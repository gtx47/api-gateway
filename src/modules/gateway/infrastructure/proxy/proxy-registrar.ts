import { Inject, Injectable, INestApplication, Logger } from '@nestjs/common';
import { Express } from 'express';
import { RouteConfig } from '../../domain/entities/route-config.entity';
import { ProxyFactoryPort } from '../../domain/ports/proxy-factory.port';
import { PROXY_FACTORY, ROUTE_TABLE } from '../../gateway.tokens';

@Injectable()
export class ProxyRegistrar {
  private readonly logger = new Logger('ProxyRegistrar');

  constructor(
    @Inject(PROXY_FACTORY) private readonly factory: ProxyFactoryPort,
    @Inject(ROUTE_TABLE) private readonly routes: RouteConfig[],
  ) {}

  registerOn(app: INestApplication): void {
    const http = app.getHttpAdapter().getInstance() as Express;

    for (const route of this.routes) {
      const middleware = this.factory.create(route);
      http.use(route.prefix, middleware);
      this.logger.log(`mounted ${route.prefix} → ${route.target} (${route.name})`);
    }
  }
}
