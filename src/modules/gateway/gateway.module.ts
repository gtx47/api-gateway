import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { BuildRouteTableUseCase } from './application/use-cases/build-route-table/build-route-table.use-case';
import { HandleProxyErrorUseCase } from './application/use-cases/handle-proxy-error/handle-proxy-error.use-case';
import { PROXY_FACTORY, ROUTE_TABLE } from './gateway.tokens';
import { ProxyErrorLogger } from './infrastructure/logging/proxy-error.logger';
import { HttpProxyFactory } from './infrastructure/proxy/http-proxy.factory';
import { ProxyRegistrar } from './infrastructure/proxy/proxy-registrar';
import { HealthController } from './interfaces/http/health.controller';

@Module({
  imports: [ConfigModule],
  controllers: [HealthController],
  providers: [
    BuildRouteTableUseCase,
    HandleProxyErrorUseCase,
    ProxyErrorLogger,
    ProxyRegistrar,
    { provide: PROXY_FACTORY, useClass: HttpProxyFactory },
    {
      provide: ROUTE_TABLE,
      inject: [BuildRouteTableUseCase],
      useFactory: (uc: BuildRouteTableUseCase) => uc.execute(),
    },
  ],
  exports: [ProxyRegistrar],
})
export class GatewayModule {}
