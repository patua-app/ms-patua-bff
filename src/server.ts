import { buildApp } from "./app.js";
import { loadEnv } from "./config/env.js";
import { startKafkaConsumer } from "./kafka/consumer.js";

async function main(): Promise<void> {
  const env = loadEnv();
  const { app, hub } = await buildApp(env);

  let consumer = null;
  try {
    consumer = await startKafkaConsumer(app, env, hub);
  } catch (error) {
    app.log.warn({ error }, "Kafka unavailable during startup; continuing without consumer");
  }

  const shutdown = async () => {
    if (consumer) {
      await consumer.disconnect();
    }
    await app.close();
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);

  await app.listen({ port: env.PORT, host: env.HOST });
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
