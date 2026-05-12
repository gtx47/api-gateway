import { Injectable, Logger } from '@nestjs/common';
import { Request } from 'express';

@Injectable()
export class ProxyErrorLogger {
  private readonly logger = new Logger('Gateway');

  log(serviceName: string, req: Request, err: unknown): void {
    const error = (err ?? {}) as { code?: string; message?: string };
    const detail = error.code ?? error.message ?? 'unknown';
    this.logger.error(
      `[gateway] proxy error → ${serviceName} ${req.method} ${req.originalUrl}: ${detail}`,
    );
  }
}
