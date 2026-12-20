import type { FastifyInstance } from "fastify";
import { z } from "zod";
import type { RealtimeHub } from "../realtime/hub.js";

const channelParamsSchema = z.object({
  channelId: z.string().min(1),
});

export async function registerRealtimeRoutes(
  app: FastifyInstance,
  hub: RealtimeHub,
): Promise<void> {
  app.get("/ws/channels/:channelId", { websocket: true }, (socket, request) => {
    const parsed = channelParamsSchema.safeParse(request.params);
    if (!parsed.success) {
      socket.close(1008, "Invalid channelId");
      return;
    }

    const unsubscribe = hub.subscribe(parsed.data.channelId, socket);
    socket.on("close", unsubscribe);
    socket.on("error", unsubscribe);
  });
}
