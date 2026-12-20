import { randomUUID } from "node:crypto";
import type { FastifyInstance } from "fastify";

export const CORRELATION_HEADER = "x-correlation-id";

declare module "fastify" {
  interface FastifyRequest {
    correlationId: string;
  }
}

export function registerCorrelationId(app: FastifyInstance): void {
  app.decorateRequest("correlationId", "");
  app.addHook("onRequest", async (request, reply) => {
    const incoming = request.headers[CORRELATION_HEADER];
    const correlationId =
      typeof incoming === "string" && incoming.trim().length > 0
        ? incoming.trim()
        : randomUUID();
    request.correlationId = correlationId;
    reply.header("X-Correlation-Id", correlationId);
  });
}
