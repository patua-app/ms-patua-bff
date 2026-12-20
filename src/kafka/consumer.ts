import type { FastifyInstance } from "fastify";
import { Kafka, type Consumer } from "kafkajs";
import type { AppEnv } from "../config/env.js";
import type { RealtimeHub } from "../realtime/hub.js";

export const BFF_KAFKA_TOPICS = [
  "negotiation.match.created",
  "negotiation.message.sent",
  "negotiation.proposal.updated",
] as const;

interface EnvelopeShape {
  eventId?: string;
  eventType?: string;
  correlationId?: string;
  payload?: {
    channelId?: string;
    [key: string]: unknown;
  };
}

export async function startKafkaConsumer(
  app: FastifyInstance,
  env: AppEnv,
  hub: RealtimeHub,
): Promise<Consumer | null> {
  if (!env.KAFKA_ENABLED) {
    app.log.info("Kafka consumer disabled by KAFKA_ENABLED=false");
    return null;
  }

  const seenEventIds = new Set<string>();
  const kafka = new Kafka({
    clientId: env.KAFKA_CLIENT_ID,
    brokers: env.KAFKA_BROKERS.split(",").map((broker) => broker.trim()),
  });

  const consumer = kafka.consumer({ groupId: env.KAFKA_GROUP_ID });
  await consumer.connect();
  await consumer.subscribe({
    topics: [...BFF_KAFKA_TOPICS],
    fromBeginning: false,
  });

  await consumer.run({
    eachMessage: async ({ topic, message }) => {
      const raw = message.value?.toString("utf8");
      if (!raw) {
        return;
      }

      let parsed: EnvelopeShape;
      try {
        parsed = JSON.parse(raw) as EnvelopeShape;
      } catch {
        app.log.warn({ topic }, "Ignoring non-JSON Kafka message");
        return;
      }

      if (parsed.eventId) {
        if (seenEventIds.has(parsed.eventId)) {
          return;
        }
        seenEventIds.add(parsed.eventId);
      }

      const channelId = parsed.payload?.channelId;
      if (channelId) {
        hub.broadcast(channelId, {
          topic,
          eventId: parsed.eventId,
          eventType: parsed.eventType,
          correlationId:
            parsed.correlationId ?? message.headers?.["X-Correlation-Id"]?.toString(),
          payload: parsed.payload,
        });
      }
    },
  });

  return consumer;
}
