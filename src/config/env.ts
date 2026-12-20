import { z } from "zod";

const envSchema = z.object({
  PORT: z.coerce.number().int().positive().default(3000),
  HOST: z.string().default("0.0.0.0"),
  CORE_API_URL: z.string().url().default("http://localhost:8080"),
  AUTH_API_URL: z.string().url().default("http://localhost:8081"),
  HTTP_TIMEOUT_MS: z.coerce.number().int().positive().default(5000),
  KAFKA_BROKERS: z.string().default("localhost:9092"),
  KAFKA_CLIENT_ID: z.string().default("ms-patua-bff"),
  KAFKA_GROUP_ID: z.string().default("ms-patua-bff"),
  KAFKA_ENABLED: z
    .enum(["true", "false"])
    .default("true")
    .transform((value) => value === "true"),
  RATE_LIMIT_MAX: z.coerce.number().int().positive().default(120),
  RATE_LIMIT_WINDOW: z.string().default("1 minute"),
});

export type AppEnv = z.infer<typeof envSchema>;

export function loadEnv(raw: NodeJS.ProcessEnv = process.env): AppEnv {
  return envSchema.parse(raw);
}
