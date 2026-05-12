import { RequestHandler } from 'express';
import { RouteConfig } from '../entities/route-config.entity';

export interface ProxyFactoryPort {
  create(route: RouteConfig): RequestHandler;
}
