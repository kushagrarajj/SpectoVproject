import dotenv from 'dotenv';
import path from 'path';

// Load .env.local first, then .env without overriding externally injected process.env secrets.
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

export interface ServerConfig {
  port: number;
  geminiApiKey: string;
  geminiModel: string;
  requestTimeoutMs: number;
  isProduction: boolean;
}

export function loadServerConfig(env: NodeJS.ProcessEnv = process.env): ServerConfig {
  const isProduction = env.NODE_ENV === 'production';
  const rawPort = isProduction
    ? env.PORT
    : env.API_PORT ?? (env.PORT && env.PORT !== '3000' ? env.PORT : undefined);
  const defaultPort = isProduction ? 3000 : 3001;
  const parsedPort = Number(rawPort);
  const port = Number.isInteger(parsedPort) && parsedPort > 0 ? parsedPort : defaultPort;

  const rawKey = (env.GEMINI_API_KEY ?? '').trim();
  const isPlaceholder =
    rawKey === '' ||
    rawKey === 'MY_GEMINI_API_KEY' ||
    rawKey === 'YOUR_GEMINI_API_KEY';

  const parsedTimeout = Number(env.MORPH_TIMEOUT_MS);
  const requestTimeoutMs =
    Number.isFinite(parsedTimeout) && parsedTimeout >= 1000 && parsedTimeout <= 60000
      ? parsedTimeout
      : 15000;

  return {
    port,
    geminiApiKey: isPlaceholder ? '' : rawKey,
    geminiModel: (env.GEMINI_MODEL ?? 'gemini-3.5-flash-lite').trim() || 'gemini-3.5-flash-lite',
    requestTimeoutMs,
    isProduction,
  };
}
