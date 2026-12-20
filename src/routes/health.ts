import type { FastifyInstance } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";

const healthResponseSchema = z.object({
  status: z.literal("UP"),
  service: z.literal("ms-patua-bff"),
});

export async function registerHealthRoutes(app: FastifyInstance): Promise<void> {
  app.withTypeProvider<ZodTypeProvider>().get(
    "/health",
    {
      schema: {
        tags: ["system"],
        response: {
          200: healthResponseSchema,
        },
      },
    },
    async () => ({
      status: "UP" as const,
      service: "ms-patua-bff" as const,
    }),
  );
}
