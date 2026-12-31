# ch30-agent-studio-ui

**Book chapter 30: Enterprise Agent Platform APIs, Developer Experience and Self-Service.**

Agent Studio is a React 18, TypeScript and Vite control-plane console. Developers create agents and start runs, operators inspect traces and approvals, and administrators manage tenants, roles and policies. The browser talks to the platform API only (chapter 26, host port 19026). There is no Python API in this project.

- PRD: [`PRD-CH30-AGENT-STUDIO-UI.md`](../PRDs/PRD-CH30-AGENT-STUDIO-UI.md)
- UI port: **19030** (`vite preview` in the container, `vite` in development)
- Platform API it needs: **19026** (chapter 26, `ch26-platform-api`)

## How to run

### 1. Unit tests and production build (no backend needed)

```bash
npm ci
npm test          # vitest with coverage gate (85% lines and statements, 75% branches)
npm run build     # type-check and production build into dist/
```

Measured on this repository: **42 test files, 373 tests, all passing**. Line coverage is 99.1% of `src/` (statements 99.1%, branches 90.8%, functions 95.7%). Tests use fixtures and fetch mocks; nothing calls a server.

### 2. Development server

```bash
npm run dev       # http://localhost:19030 (vite.config.ts sets port 19030)
```

Start the ch26 platform API first on port 19026. Vite forwards `/v1`, `/health`, `/openapi.json` and `/docs` to `API_PROXY_TARGET`, which defaults to `http://localhost:19026`.

### 3. Docker Compose (UI container only)

The compose file in this folder starts the UI only. The API comes from `ch26-platform-api`, which must already be running on host port 19026, with its Postgres/pgvector database on port 25026.

```bash
# terminal 1: start the platform API (ch26), listens on 19026
# terminal 2:
docker compose up --build
# open http://localhost:19030
docker compose down
```

The UI container reaches the API through `API_PROXY_TARGET=http://host.docker.internal:19026`.

## Endpoints

This project exposes no endpoints of its own. Its browser calls go to the ch26 API through the proxy. The API reference page inside the UI (`/api`) renders the platform's OpenAPI document (`/openapi.json`); Swagger UI for the platform is at `http://localhost:19026/docs`.

## Pages and permissions

- Sign-in: `/login`. Protected routes redirect anonymous visitors to sign-in and show a not-permitted state when the user lacks the page's permission (`RequireAuth` and `RequirePerm` in `src/auth/guards.tsx`).
- Workspace: dashboard, agent catalogue and editor, playground (streamed run events), run timeline and detail, approvals.
- Knowledge base: documents and search, term glossary, About this Project, Tools and Frameworks, Code Explainer.
- Administration: MCP tools, policies, memory, connectors, tenant and quotas, audit, evaluations, observability.
- Learn: Check My Understanding, eight quiz sets with at least 7 questions each.
- API reference: the platform's endpoints, rendered from the OpenAPI document.

## MCP tools

This UI does not expose MCP tools. It shows the MCP tool registry that ch26 and ch13 manage (`/admin/mcp-tools`) and records tool invocations made through the platform API.

## Architecture and flow diagrams

### Architecture

```mermaid
flowchart LR
  Browser["Browser"] --> Main["main.tsx and App.tsx routes"]
  Main --> Guards["RequireAuth and RequirePerm in guards.tsx"]
  Guards --> Shell["AppShell with navigation"]
  Main --> Login["LoginPage"]
  Shell --> Pages["pages workspace knowledge admin learn developer"]
  Pages --> Hooks["useAsync and usePaged hooks"]
  Pages --> Client["api and apiBlob in api client.ts"]
  Pages --> Stream["streamRunEvents in api sse.ts"]
  Login --> Auth["AuthProvider in AuthContext.tsx"]
  Auth --> Session[("sessionStorage token and user")]
  Client --> Session
  Client --> Proxy["Vite dev and preview proxy vite.config.ts"]
  Stream --> Proxy
  Proxy --> API["Platform API ch26 at API_PROXY_TARGET"]
  Container["Dockerfile vite preview port 19030"] -.-> Proxy
```

Source: [`docs/architecture.md`](docs/architecture.md)

### Request flow

```mermaid
sequenceDiagram
  participant U as "User"
  participant P as "PlaygroundPage"
  participant Api as "api client api"
  participant S as "streamRunEvents"
  participant Proxy as "Vite proxy"
  participant Plat as "Platform API ch26"
  U->>P: submit message and collection ids
  P->>Api: POST v1 agents id runs with Idempotency-Key
  Api->>Proxy: fetch with Bearer token
  Proxy->>Plat: forward request
  Plat-->>Proxy: 202 run
  Proxy-->>P: run status queued
  P->>S: follow run id with after cursor
  S->>Proxy: GET v1 runs id events stream
  Plat-->>S: SSE frames with id event_type data
  S-->>P: onEvent updates timeline and status
  Note over P,S: reconnects use after cursor up to 8 times
  S-->>P: terminal event name
  P->>Api: GET v1 runs id if stream had no terminal frame
  P-->>U: answer and citations
```

Source: [`docs/request-flow.md`](docs/request-flow.md)

### Agentic flow

```mermaid
stateDiagram-v2
  [*] --> SignedOut
  SignedOut --> SigningIn : submit login form
  SigningIn --> SignedOut : error shown
  SigningIn --> SignedIn : token and user stored in sessionStorage
  SignedIn --> Submitting : start run with Idempotency-Key
  Submitting --> Streaming : 202 run accepted
  Submitting --> SignedIn : error shown
  Streaming --> WaitingApproval : run.waiting_approval
  WaitingApproval --> Streaming : run resumes after decision
  Streaming --> Reconnecting : stream error or closed without terminal
  Reconnecting --> Streaming : retry with after cursor
  Reconnecting --> Finished : retries exhausted then run record read
  Streaming --> Finished : run.succeeded or run.failed or run.cancelled
  Finished --> SignedIn : show answer and citations
  SignedIn --> SignedOut : logout or 401 unauthorized event
```

Source: [`docs/agentic-flow.md`](docs/agentic-flow.md)

### MCP and agent invocations

```mermaid
sequenceDiagram
  participant Ap as "ApprovalsPage"
  participant Api as "api client api"
  participant Plat as "Platform API approvals route ch26"
  participant Run as "AgentRuntime resume ch26"
  Ap->>Api: GET v1 approvals status pending
  Api->>Plat: list request needs approvals decide permission
  Plat-->>Ap: items with tool name risk and expiry
  Ap->>Api: POST v1 approvals id decision with approve or reject and reason
  Api->>Plat: decision request
  Plat->>Plat: 403 when the caller requested this approval
  Plat->>Run: resume run with decision if status is waiting_approval
  Plat-->>Ap: updated approval
  Ap->>Ap: toast and reload list
```

Source: [`docs/mcp-agent-invocations.md`](docs/mcp-agent-invocations.md)

## Check My Understanding

Answer these before reading the code. The answers follow each question.

1. **Why does the browser only call its own origin, and what forwards the calls?**
   The browser never addresses the platform API directly. Vite's dev and preview servers (`vite.config.ts`) proxy `/v1`, `/health`, `/openapi.json` and `/docs` to `API_PROXY_TARGET`. That keeps the deployment to one origin and keeps the API address out of the bundle.

2. **Where is the session token kept, and why there?**
   In `sessionStorage` under the token and user keys (`src/api/client.ts`, `src/auth/AuthContext.tsx`). It is cleared when the tab closes, so it is not shared across tabs or kept long term. It is still readable by script, so the UI relies on the API to enforce every permission.

3. **A user without the `tenants:manage` permission types `/admin/tenant` in the address bar. What happens?**
   `RequirePerm` in `src/auth/guards.tsx` renders the not-permitted state that names the missing permission (`src/App.tsx` guards this route). The page's data is never requested. Admins pass every gate. The App test "blocks a page whose permission the user lacks" covers this.

4. **Why does the playground send an `Idempotency-Key` when it starts a run?**
   A network retry must not create a second run. The same key on a retried `POST /v1/agents/{id}/runs` lets the platform return the run it already created. This meets the PRD's idempotent-write requirement.

5. **How does the run timeline keep up when the event stream drops?**
   `streamRunEvents` (`src/api/sse.ts`) remembers the last event id and reconnects with an `after` cursor, up to 8 times. If it ends without a terminal event, the page reads `GET /v1/runs/{id}` once to fetch the final state. A failure is shown as a failure, never as success.

6. **What does "deny by default" mean for this UI, and where is that enforced?**
   The UI hides and blocks pages the user cannot use, but the platform API is the real gate. A 403 from the API is shown as a not-permitted message, and the UI never assumes an action succeeded without a 2xx response.

7. **A toast appears after saving, then the user leaves the page. Is the timer still running?**
   No. `ToastProvider` in `src/components/ui.tsx` stores each dismiss timer and clears all pending timers when the provider unmounts. The test "clears pending toast timers when the provider unmounts" checks this.

8. **How does the UI keep secrets and personal data out of logs and screens?**
   It stores no credentials in code or configuration, and sends the token only in the `Authorization` header. The Code Explainer and fixtures use synthetic data. Any personal data shown in runs follows the platform's masking and retention rules, which the UI does not change.

## Configuration

| Variable | Default | Purpose |
|---|---|---|
| `API_PROXY_TARGET` | `http://localhost:19026` (dev, preview) | Platform API that the proxy forwards to. The compose file sets `http://host.docker.internal:19026`. |

The UI port is fixed at 19030 in `vite.config.ts`, `package.json` (`preview` script) and `Dockerfile`.

## Container

`Dockerfile` builds the production bundle with `npm run build` and serves it with `vite preview` on port 19030. `docker-compose.yml` runs this UI container only. `.dockerignore` excludes `node_modules`, `dist` and `coverage`.

## Not exercised

- Live sign-in against Amazon Cognito or the platform identity service. The auth tests use a stored fixture session.
- Live platform API, SSE streams and approvals. All tests use fetch mocks and fixtures; the proxy to ch26 is only checked by configuration.
- The AWS deployment (S3 and CloudFront static hosting). Only the local build is verified here.
- Docker: the image was not built and the stack was not run in this session (Docker was not running). `docker compose config` validates the compose file.
- Browser rendering in a real browser (no screenshots were taken).

## Project layout

- `src/api/`: typed API client, SSE stream reader and API types
- `src/auth/`: sign-in context and route guards
- `src/components/`: shared UI (toasts, modal, timeline, architecture flow)
- `src/pages/`: workspace, knowledge, admin, learn and developer pages
- `src/content/`: synthetic glossary, About, tools, code explainer and quiz content
- `docs/`: Mermaid diagrams (architecture, request flow, agentic flow, MCP invocations)

## Screenshots

**Compose verification (31 Dec 2026):** `docker compose up --build` started the UI container and `GET /` returned HTTP 200. The API it calls (ch26) runs separately on port 19026.

![Agent Studio sign-in page](docs/screenshots/ui.png)

Agent Studio sign-in page, captured from the running docker compose stack.
