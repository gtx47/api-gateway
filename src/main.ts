import 'reflect-metadata';
import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ProxyRegistrar } from './modules/gateway/infrastructure/proxy/proxy-registrar';
import { GlobalExceptionFilter } from './shared/filters/http-exception.filter';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule, { bodyParser: false });

  app.enableCors();

  // Montar los proxies ANTES de app.init() para que Express los evalúe
  // antes del routing de Nest y de su NotFoundException catch-all.
  app.get(ProxyRegistrar).registerOn(app);

  app.useGlobalFilters(new GlobalExceptionFilter());
  await app.init();

  const port = app.get(ConfigService).get<number>('PORT') ?? 8080;
  await app.listen(port);
  new Logger('Bootstrap').log(`[gateway] :${port}`);
}

bootstrap().catch((err) => {
  // eslint-disable-next-line no-console
  console.error('[gateway] bootstrap fail', err);
  process.exit(1);
});
