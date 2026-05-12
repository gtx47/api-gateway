import { Injectable } from '@nestjs/common';
import { Request, RequestHandler, Response } from 'express';
import { createProxyMiddleware } from 'http-proxy-middleware';
import { HandleProxyErrorUseCase } from '../../application/use-cases/handle-proxy-error/handle-proxy-error.use-case';
import { RouteConfig } from '../../domain/entities/route-config.entity';
import { ProxyFactoryPort } from '../../domain/ports/proxy-factory.port';
import { ProxyErrorLogger } from '../logging/proxy-error.logger';

@Injectable()
export class HttpProxyFactory implements ProxyFactoryPort {
  constructor(
    private readonly errorHandler: HandleProxyErrorUseCase,
    private readonly errorLogger: ProxyErrorLogger,
  ) {}

  create(route: RouteConfig): RequestHandler {
    return createProxyMiddleware({
      target: route.target,
      changeOrigin: true,
      pathRewrite: route.pathRewrite,
      onError: (err: Error, req: Request, res: Response): void => {
        this.errorLogger.log(route.name, req, err);
        if (res.headersSent) return;
        const { status, body } = this.errorHandler.handle(route.name, err);
        res.status(status).json(body);
      },
    }) as RequestHandler;
  }
}
