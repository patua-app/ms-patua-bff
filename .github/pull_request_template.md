# 🐾 Pull Request

> **Resumo:** <!-- Descreva em 1 ou 2 frases o objetivo deste PR -->

| Campo | Valor |
| --- | --- |
| **Tipo** | `feat` / `fix` / `refactor` / `chore` / `docs` |
| **Issue / Tarefa** | <!-- #123 ou link --> |
| **RF / RNF** | <!-- ex.: RF-001, RNF-003 (ou N/A) --> |
| **Repos impactados** | <!-- ex.: ms-patua-core, ms-patua-bff (ou somente este) --> |

---

## 📌 Contexto
<!-- O que motivou essa alteração e por que ela está sendo feita agora? -->

## 🛠️ O que foi feito
- [ ] Nova funcionalidade ou correção de bug
- [ ] Refatoração ou ajuste técnico
- [ ] Atualização de dependências ou variáveis de ambiente (`.env.example`)
- [ ] Banco de dados (Flyway PostgreSQL / MongoDB), OpenAPI ou tópicos Kafka

## 🧪 Como validar
<!-- Passos objetivos para testar localmente -->
1. 
2. 

## ✅ Checklist de Qualidade
- [ ] **Auto-review:** sem código comentado, logs de debug, imports sobrando ou comentários desnecessários.
- [ ] **Build e testes:** `typecheck`, build e testes passaram localmente.
- [ ] **Contratos e env:** novas variáveis documentadas em `.env.example` e sem quebras inesperadas.
- [ ] **LGPD e segurança:** nenhum dado sensível (CPF, endereço residencial, dados médicos, denunciante) ou segredo exposto.
- [ ] **Padrões Patuá:** `X-Correlation-Id` propagado (quando aplicável) e sem travessões em docs/READMEs.
- [ ] **Performance:** sem queries, renderizações ou loops redundantes.

<details>
<summary><b>📸 Evidências visuais (Web / Mobile)</b></summary>

<br>

<!-- Arraste prints ou GIFs aqui quando houver alteração visual -->

</details>
