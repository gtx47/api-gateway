import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { RouteConfig } from '../../../domain/entities/route-config.entity';

@Injectable()
export class BuildRouteTableUseCase {
  constructor(private readonly config: ConfigService) {}

  execute(): RouteConfig[] {
    const authUrl = this.config.getOrThrow<string>('AUTH_URL');
    const usersUrl = this.config.getOrThrow<string>('USERS_URL');
    const productsUrl = this.config.getOrThrow<string>('PRODUCTS_URL');
    const ordersUrl = this.config.getOrThrow<string>('ORDERS_URL');
    const paymentsUrl = this.config.getOrThrow<string>('PAYMENTS_URL');

    return [
      new RouteConfig({
        name: 'auth',
        prefix: '/api/auth',
        target: authUrl,
        pathRewrite: { '^/api/auth': '' },
      }),
      new RouteConfig({
        name: 'auth-admin-promote',
        prefix: '/api/admin/promote',
        target: authUrl,
        pathRewrite: { '^/api/admin/promote': '/promote' },
      }),
      new RouteConfig({
        name: 'auth-admin-resync',
        prefix: '/api/admin/resync-users',
        target: authUrl,
        pathRewrite: { '^/api/admin/resync-users': '/admin/resync-users' },
      }),
      new RouteConfig({
        name: 'orders-admin-metrics',
        prefix: '/api/admin/metrics',
        target: ordersUrl,
        pathRewrite: { '^/api': '' },
      }),
      new RouteConfig({
        name: 'users',
        prefix: '/api/users',
        target: usersUrl,
        pathRewrite: { '^/api': '' },
      }),
      new RouteConfig({
        name: 'products',
        prefix: '/api/products',
        target: productsUrl,
        pathRewrite: { '^/api': '' },
      }),
      new RouteConfig({
        name: 'orders',
        prefix: '/api/orders',
        target: ordersUrl,
        pathRewrite: { '^/api': '' },
      }),
      new RouteConfig({
        name: 'payments',
        prefix: '/api/payments',
        target: paymentsUrl,
        pathRewrite: { '^/api': '' },
      }),
    ];
  }
}
