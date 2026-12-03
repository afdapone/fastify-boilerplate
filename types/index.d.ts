import type {
  FastifyError,
  FastifyInstance,
  FastifyPluginAsync,
  FastifyServerOptions,
} from 'fastify';
import '@fastify/sensible';

declare global {
  type FastifyPlugin = FastifyPluginAsync;
  type FastifyOptions = FastifyServerOptions;
  type FastifyApp = FastifyInstance;
  type AppError = FastifyError;

  interface User {
    id: string;
    email: string;
    role: 'admin' | 'user';
  }

  interface AppConfig {
    port: number;
    host: string;
    nodeEnv: 'development' | 'production' | 'test';
    logLevel: string;
  }

  namespace NodeJS {
    interface ProcessEnv {
      PORT?: string;
      HOST?: string;
      NODE_ENV?: 'development' | 'production' | 'test';
      LOG_LEVEL?: string;
    }
  }
}

declare module 'fastify' {
  interface FastifyInstance {
    config: AppConfig;
  }
}
