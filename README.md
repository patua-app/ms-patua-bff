# ms-patua-bff

Backend for Frontend em Node.js + TypeScript + Fastify. Agrega chamadas REST para `ms-patua-core` e `ms-patua-auth` (sem acesso direto a PostgreSQL ou MongoDB) e entrega eventos em tempo real via WebSocket a partir do Apache Kafka.

## Execução local

1. Suba a infraestrutura na raiz do workspace (`docker compose up -d`).
2. Copie `.env.example` para `.env` se precisar sobrescrever valores locais.
3. Instale e execute:
   ```bash
   npm install
   npm run dev
   ```

## Scripts

- `npm run dev`: inicia em modo watch com `tsx`.
- `npm run typecheck`: valida tipagem TypeScript.
- `npm test`: executa testes unitários com `vitest`.
- `npm run build`: compila para `dist/`.

Documentação OpenAPI: `http://localhost:3000/docs`
Health: `http://localhost:3000/health`
WebSocket: `ws://localhost:3000/ws/channels/:channelId`
