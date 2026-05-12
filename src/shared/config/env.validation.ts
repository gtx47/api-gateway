export interface EnvVars {
  PORT: number;
  AUTH_URL: string;
  USERS_URL: string;
  PRODUCTS_URL: string;
  ORDERS_URL: string;
  PAYMENTS_URL: string;
}

const URL_REGEX = /^https?:\/\/.+/i;

function readUrl(
  config: Record<string, unknown>,
  key: string,
  fallback: string,
): string {
  const value = (config[key] as string | undefined) ?? fallback;
  if (!URL_REGEX.test(value)) {
    throw new Error(`${key} debe ser una URL http(s) válida`);
  }
  return value;
}

export function validateEnv(config: Record<string, unknown>): EnvVars {
  const portRaw = config.PORT ?? '8080';
  const port = Number(portRaw);
  if (!Number.isInteger(port) || port <= 0) {
    throw new Error(`PORT inválido: ${String(portRaw)}`);
  }

  return {
    PORT: port,
    AUTH_URL: readUrl(config, 'AUTH_URL', 'http://localhost:3001'),
    USERS_URL: readUrl(config, 'USERS_URL', 'http://localhost:3002'),
    PRODUCTS_URL: readUrl(config, 'PRODUCTS_URL', 'http://localhost:3003'),
    ORDERS_URL: readUrl(config, 'ORDERS_URL', 'http://localhost:3004'),
    PAYMENTS_URL: readUrl(config, 'PAYMENTS_URL', 'http://localhost:3005'),
  };
}
