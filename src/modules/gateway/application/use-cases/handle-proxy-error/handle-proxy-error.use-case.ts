import { Injectable } from '@nestjs/common';

export interface ProxyErrorResult {
  status: number;
  body: { success: false; error: string };
}

interface ProxyErrorLike {
  code?: string;
  message?: string;
}

@Injectable()
export class HandleProxyErrorUseCase {
  handle(serviceName: string, err: unknown): ProxyErrorResult {
    const error = (err ?? {}) as ProxyErrorLike;
    const isConnRefused = error.code === 'ECONNREFUSED';
    const status = isConnRefused ? 503 : 502;
    const message = isConnRefused
      ? `${serviceName} no disponible`
      : `Error al contactar ${serviceName}: ${error.message ?? 'unknown'}`;

    return {
      status,
      body: { success: false, error: message },
    };
  }
}
