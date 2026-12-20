import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import rateLimit from "@fastify/rate-limit";
import swagger from "@fastify/swagger";
import swaggerUi from "@fastify/swagger-ui";
import websocket from "@fastify/websocket";
import Fastify, { type FastifyInstance } from "fastify";
import {
  jsonSchemaTransform,
  serializerCompiler,
  validatorCompiler,
} from "fastify-type-provider-zod";
import { ServiceClient } from "./clients/serviceClient.js";
import type { AppEnv } from "./config/env.js";
import { registerCorrelationId } from "./plugins/correlationId.js";
import { RealtimeHub } from "./realtime/hub.js";
import { registerHealthRoutes } from "./routes/health.js";
import { registerRealtimeRoutes } from "./routes/realtime.js";

export interface AppContext {
  app: FastifyInstance;
  hub: RealtimeHub;
  coreClient: ServiceClient;
  authClient: ServiceClient;
}

export async function buildApp(env: AppEnv): Promise<AppContext> {
  const app = Fastify({ logger: true });
  const hub = new RealtimeHub();
  const coreClient = new ServiceClient({
    baseUrl: env.CORE_API_URL,
    timeoutMs: env.HTTP_TIMEOUT_MS,
  });
  const authClient = new ServiceClient({
    baseUrl: env.AUTH_API_URL,
    timeoutMs: env.HTTP_TIMEOUT_MS,
  });

  app.setValidatorCompiler(validatorCompiler);
  app.setSerializerCompiler(serializerCompiler);
  registerCorrelationId(app);

  await app.register(cors, { origin: true });
  await app.register(helmet, { contentSecurityPolicy: false });
  await app.register(rateLimit, {
    max: env.RATE_LIMIT_MAX,
    timeWindow: env.RATE_LIMIT_WINDOW,
  });
  await app.register(websocket);
  await app.register(swagger, {
    openapi: {
      info: {
        title: "Patuá BFF API",
        version: "0.1.0",
      },
    },
    transform: jsonSchemaTransform,
  });
  await app.register(swaggerUi, { routePrefix: "/docs" });

  await registerHealthRoutes(app);
  await registerRealtimeRoutes(app, hub);

  return { app, hub, coreClient, authClient };
}
