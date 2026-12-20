import { describe, expect, it } from "vitest";
import { buildApp } from "../src/app.js";
import { loadEnv } from "../src/config/env.js";
import { RealtimeHub } from "../src/realtime/hub.js";

describe("ms-patua-bff", () => {
  it("returns UP on /health and echoes X-Correlation-Id", async () => {
    const env = loadEnv({ KAFKA_ENABLED: "false" });
    const { app } = await buildApp(env);

    const response = await app.inject({
      method: "GET",
      url: "/health",
      headers: {
        "x-correlation-id": "corr-bff-123",
      },
    });

    expect(response.statusCode).toBe(200);
    expect(response.headers["x-correlation-id"]).toBe("corr-bff-123");
    expect(response.json()).toEqual({ status: "UP", service: "ms-patua-bff" });

    await app.close();
  });

  it("broadcasts events to subscribed sockets and unsubscribes cleanly", () => {
    const hub = new RealtimeHub();
    const received: string[] = [];
    const unsubscribe = hub.subscribe("channel-1", {
      readyState: 1,
      send: (data) => received.push(data),
    });

    expect(hub.broadcast("channel-1", { text: "oi" })).toBe(1);
    expect(received).toEqual(['{"text":"oi"}']);

    unsubscribe();
    expect(hub.broadcast("channel-1", { text: "depois" })).toBe(0);
  });
});
