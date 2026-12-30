export interface CapabilityMapping {
  id: string;
  title: string;
  module: string;
  status: 'Implemented' | 'In progress' | 'Designed';
}

/** Maps each capability area to the module that implements it in this repository. */
export const CAPABILITY_MAP: CapabilityMapping[] = [
  { id: 'CAP-001', title: 'Platform foundation', module: 'ch26-platform-api: app/main.py (FastAPI control plane), app/security.py, database/migrations/', status: 'Implemented' },
  { id: 'CAP-002', title: 'Agent runtime and SDK', module: 'ch11-agent-runtime-sdk: app/agent.py (runtime loop with step, token and time budgets, cancellation, replayable event trail)', status: 'Implemented' },
  { id: 'CAP-003', title: 'Agent hub and orchestrator', module: 'ch17-agent-orchestration: app/agent.py (LangGraph templates with approval gate), app/strands_adapter.py (Strands adapter)', status: 'Implemented' },
  { id: 'CAP-004', title: 'LLM gateway and model router', module: 'ch12-llm-gateway: app/llm.py (OfflineModel and BedrockModel behind one interface), app/agent.py (routing by data classification)', status: 'Implemented' },
  { id: 'CAP-005', title: 'MCP and tool registry', module: 'ch13-mcp-tool-registry: app/registry.py (tool manifest), app/gateway.py (allowlist, schema check, timeout, call log), app/mcp_server.py', status: 'Implemented' },
  { id: 'CAP-006', title: 'Knowledge and RAG platform', module: 'ch24-knowledge-rag: app/ingestion.py (scan, parse, classify, chunk, embed), app/tools.py (hybrid RRF search), app/store.py (pgvector)', status: 'Implemented' },
  { id: 'CAP-007', title: 'Embedding and vector service', module: 'ch38-embeddings-vector: app/llm.py (offline hash embedder, Bedrock Titan adapter), app/store.py (pgvector cosine store)', status: 'Implemented' },
  { id: 'CAP-008', title: 'Agent memory', module: 'ch37-agent-memory: app/tools.py (memory tiers, redaction, relevance recall within a size budget, retention)', status: 'Implemented' },
  { id: 'CAP-009', title: 'Identity and zero trust', module: 'ch32-identity: app/tools.py (PBKDF2 login, signed tokens, RBAC and clearance checks, login rate limits)', status: 'Implemented' },
  { id: 'CAP-010', title: 'Authorization and policy enforcement', module: 'ch33-policy: app/pdp.py (OPA decision point client), policies/platform/authz.rego', status: 'Implemented' },
  { id: 'CAP-011', title: 'Agent Studio React portal', module: 'ch30-agent-studio-ui: src/', status: 'Implemented' },
  { id: 'CAP-012', title: 'Evaluation and quality engineering', module: 'ch42-evaluation: app/harness.py (golden-suite runner), app/gate.py (release gate, exits 1 below threshold)', status: 'Implemented' },
  { id: 'CAP-013', title: 'Observability and AgentOps', module: 'ch43-observability: app/tools.py (run counts, success rate, p50/p95/p99 latency, breakdowns by agent and model)', status: 'Implemented' },
  { id: 'CAP-014', title: 'Enterprise integration and data connectors', module: 'ch21-connectors: app/tools.py (approved-host egress check, paged JSON sync with saved cursor)', status: 'In progress' },
  { id: 'CAP-015', title: 'Workflow and event processing', module: 'ch20-workflows: app/agent.py (WorkflowAgent with approval gates and compensation)', status: 'In progress' },
  { id: 'CAP-016', title: 'Multi-tenant governance', module: 'ch53-governance: app/tools.py (hash-chained audit log, verification, CSV export)', status: 'Implemented' },
  { id: 'CAP-017', title: 'Scalability, resilience and FinOps', module: 'ch29-infrastructure: terraform/ (AWS stack, checked by offline tests, not deployed); ch32-identity: app/tools.py (rate limits, memory or DynamoDB backend)', status: 'Designed' },
  { id: 'CAP-018', title: 'Reference applications and capstone', module: 'ch57-reference-apps: catalog/apps.json, apps/ (threat models, architecture, runbooks), evals/datasets/ (golden suites)', status: 'Implemented' },
];

export interface ReferenceAppSummary {
  name: string;
  template: 'research' | 'workflow' | 'knowledge';
  purpose: string;
  flow: string[];
}

export const REFERENCE_APPS: ReferenceAppSummary[] = [
  {
    name: 'Research assistant',
    template: 'research',
    purpose: 'Answers open questions by planning sub-questions, searching the knowledge base and citing sources.',
    flow: ['plan', 'retrieve', 'synthesise', 'cite'],
  },
  {
    name: 'Enterprise workflow agent',
    template: 'workflow',
    purpose: 'Runs a multi-step business process (for example a refund or access request) and pauses for approval on risky steps.',
    flow: ['intake', 'validate', 'approval gate', 'execute', 'notify'],
  },
  {
    name: 'Enterprise knowledge assistant',
    template: 'knowledge',
    purpose: 'Grounded Q and A over company documents with permission-aware retrieval and citations.',
    flow: ['classify question', 'hybrid retrieve', 'ground answer', 'cite'],
  },
];

export interface DeliveryPhase {
  phase: string;
  title: string;
  scope: string[];
}

export const DELIVERY_PHASES: DeliveryPhase[] = [
  {
    phase: 'Phase 0',
    title: 'Foundation',
    scope: ['Repository layout, Docker Compose, PostgreSQL 16 with pgvector, health endpoints', 'Auth, RBAC and tenant scoping'],
  },
  {
    phase: 'Phase 1',
    title: 'Agents and tools',
    scope: ['Agent SDK contract, LangGraph and Strands adapters', 'MCP tool registry and tool gateway with OPA checks'],
  },
  {
    phase: 'Phase 2',
    title: 'Knowledge and memory',
    scope: ['Ingestion pipeline and hybrid retrieval with RRF', 'Memory types and tenant memory controls'],
  },
  {
    phase: 'Phase 3',
    title: 'Experience and operations',
    scope: ['Agent Studio UI, approvals and run timelines', 'Evaluations, observability, connectors and workflows'],
  },
  {
    phase: 'Phase 4',
    title: 'Release',
    scope: ['Reference applications and capstone', 'AWS deployment as Terraform (ECS Fargate, chapter 29), scaling and FinOps guardrails'],
  },
];

export interface ArchitectureLayer {
  name: string;
  detail: string;
}

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  { name: 'React UI', detail: 'Agent Studio: same-origin SPA; holds only the bearer token.' },
  { name: 'FastAPI API', detail: 'Auth (JWT), RBAC, rate limits, error envelopes with trace_id, OpenAPI 3.1.' },
  { name: 'Agent hub and runtime', detail: 'LangGraph and Strands adapters behind one SDK contract; run events and idempotency.' },
  { name: 'LLM gateway', detail: 'Amazon Bedrock for chat and embeddings, or an offline model for local work.' },
  { name: 'MCP tool registry', detail: 'In-process MCP servers. Every call passes schema check, OPA, approval gate, execution and audit.' },
  { name: 'OPA policy', detail: 'Rego decisions for tools, memory and data access.' },
  { name: 'PostgreSQL and pgvector', detail: 'Relational state, checkpoints, audit and vector embeddings.' },
  { name: 'Rate-limit counters and run metrics', detail: 'Rate-limit counters (memory locally, DynamoDB on AWS) and run metrics for every hop.' },
];
