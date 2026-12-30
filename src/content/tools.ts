export type ToolCategory =
  | 'Language and runtime'
  | 'Backend API'
  | 'Agents and orchestration'
  | 'Tools and protocols'
  | 'Data and retrieval'
  | 'Security and policy'
  | 'Observability'
  | 'LLM and embeddings'
  | 'Cloud (AWS)'
  | 'Delivery and testing'
  | 'Frontend';

export interface ToolEntry {
  name: string;
  category: ToolCategory;
  version: string;
  role: string;
  why: string;
}

export const TOOL_CATEGORIES: ToolCategory[] = [
  'Language and runtime',
  'Backend API',
  'Agents and orchestration',
  'Tools and protocols',
  'Data and retrieval',
  'Security and policy',
  'Observability',
  'LLM and embeddings',
  'Cloud (AWS)',
  'Delivery and testing',
  'Frontend',
];

export const TOOLS: ToolEntry[] = [
  { name: 'Python', category: 'Language and runtime', version: '3.12', role: 'Backend language for the API, agents, ingestion and tests.', why: 'Mature AI and data ecosystem; typing and async support for I/O-heavy agent code.' },
  { name: 'FastAPI', category: 'Backend API', version: '0.115+', role: 'HTTP API with dependency injection, streaming responses and generated OpenAPI.', why: 'Async-first, typed request models and automatic Swagger UI at /docs.' },
  { name: 'Pydantic v2', category: 'Backend API', version: '2.x', role: 'Request, response and configuration models with validation.', why: 'Fast validation in Rust core; the same models produce the OpenAPI schema.' },
  { name: 'Uvicorn', category: 'Backend API', version: '0.30+', role: 'ASGI server that runs the FastAPI app in the container.', why: 'Standard production server for ASGI with HTTP/1.1 streaming support.' },
  { name: 'LangGraph', category: 'Agents and orchestration', version: '0.2.x', role: 'Stateful agent graphs with conditional edges, loops and human interrupts.', why: 'Explicit control flow is easier to audit than free-form loops.' },
  { name: 'langgraph-checkpoint-postgres', category: 'Agents and orchestration', version: '2.x', role: 'Persists graph checkpoints in PostgreSQL.', why: 'Runs survive restarts and can pause for approvals using the same database.' },
  { name: 'Strands Agents SDK', category: 'Agents and orchestration', version: '1.x', role: 'Model-driven agent framework used as the second adapter behind the SDK contract.', why: 'Shows that the contract, not a framework, is the stable interface.' },
  { name: 'Model Context Protocol (MCP) Python SDK (FastMCP)', category: 'Tools and protocols', version: '1.x', role: 'Defines and hosts in-process MCP servers that expose tools with typed schemas.', why: 'An open standard for tool discovery and calls, so tools stay portable.' },
  { name: 'PostgreSQL 16', category: 'Data and retrieval', version: '16', role: 'System of record for agents, runs, events, approvals, audit and documents.', why: 'Transactions, JSONB and row-level tenant scoping in one engine.' },
  { name: 'pgvector', category: 'Data and retrieval', version: '0.7+', role: 'Vector column type, cosine distance operator and HNSW index for embeddings.', why: 'Keeps vectors next to relational data, so one backup and one access model covers both.' },
  { name: 'psycopg 3 and psycopg-pool', category: 'Data and retrieval', version: '3.2+', role: 'PostgreSQL driver and connection pool used by repositories.', why: 'Native async support and pooling that caps connections under load.' },
  { name: 'Amazon DynamoDB', category: 'Data and retrieval', version: 'managed', role: 'Atomic rate-limit counters with a TTL attribute (chapter 32 DynamoDB backend; in-memory counters locally).', why: 'Counters expire by TTL, so no cleanup job is needed for per-tenant request limits.' },
  { name: 'Open Policy Agent (OPA)', category: 'Security and policy', version: '0.70+', role: 'Policy decision point. Called before every tool invocation and memory access.', why: 'Policies live outside application code and can be tested and versioned.' },
  { name: 'Rego', category: 'Security and policy', version: 'OPA v1', role: 'Language for the policy rules evaluated by OPA.', why: 'Declarative rules that are easy to review in a pull request.' },
  { name: 'PyJWT', category: 'Security and policy', version: '2.9+', role: 'Creates and verifies bearer tokens with issuer, audience and expiry checks.', why: 'Small, widely reviewed library for standard JWT handling.' },
  { name: 'Amazon CloudWatch', category: 'Observability', version: 'managed', role: 'Log groups, metrics and alarms for the ECS stack defined in chapter 29.', why: 'Central logs and alarms without running a monitoring server.' },
  { name: 'pypdf', category: 'Data and retrieval', version: '4.x', role: 'Extracts text and page numbers from PDF files during ingestion.', why: 'Pure Python, no native dependencies, page-level citations.' },
  { name: 'python-docx', category: 'Data and retrieval', version: '1.1+', role: 'Reads paragraphs and headings from DOCX files.', why: 'Lightweight parser for Word documents without Office installed.' },
  { name: 'BeautifulSoup', category: 'Data and retrieval', version: '4.12+', role: 'Strips HTML to text during normalisation.', why: 'Tolerant parser for messy real-world HTML.' },
  { name: 'jsonschema', category: 'Security and policy', version: '4.x', role: 'Checks tool arguments and outputs against declared JSON schemas.', why: 'Rejects malformed tool calls before policy or execution.' },
  { name: 'pytest', category: 'Delivery and testing', version: '8.x', role: 'Unit and integration tests for the backend.', why: 'Simple fixtures and parametrised tests for agent and policy logic.' },
  { name: 'Amazon Bedrock (Converse API and Titan embeddings)', category: 'LLM and embeddings', version: 'managed', role: 'Hosted chat models behind the chapter 12 gateway and Titan Text Embeddings V2 behind the chapter 38 embedder, used only when configured.', why: 'AWS-managed models with IAM access control; offline models cover local work and tests.' },
  { name: 'Amazon ECS on AWS Fargate', category: 'Cloud (AWS)', version: 'managed', role: 'Runs the API, UI and worker containers in the chapter 29 Terraform stack.', why: 'Serverless containers with no cluster to operate.' },
  { name: 'Amazon RDS for PostgreSQL', category: 'Cloud (AWS)', version: '16 with pgvector', role: 'Managed PostgreSQL that hosts relational data and vectors on AWS.', why: 'Managed backups and the pgvector extension in one engine.' },
  { name: 'AWS Secrets Manager', category: 'Cloud (AWS)', version: 'managed', role: 'Stores provider keys and database secrets; the browser never receives them.', why: 'Central secret storage with KMS encryption and access audit (chapter 29 Terraform).' },
  { name: 'Amazon ECR', category: 'Cloud (AWS)', version: 'managed', role: 'Stores the built container images for the ECS stack.', why: 'Private registry in the same AWS account as the runtime.' },
  { name: 'Docker and Docker Compose', category: 'Delivery and testing', version: 'Compose v2', role: 'Runs PostgreSQL with pgvector, OPA, the API and the UI together locally.', why: 'One command brings up the whole platform with the same service names as production.' },
  { name: 'React 18', category: 'Frontend', version: '18.3', role: 'Component model for Agent Studio.', why: 'Mature ecosystem and concurrent rendering for live run streams.' },
  { name: 'TypeScript', category: 'Frontend', version: '5.6', role: 'Typed API contract and components.', why: 'Catches contract drift between the UI and the OpenAPI document.' },
  { name: 'Vite', category: 'Frontend', version: '7.x', role: 'Dev server, production build and the API proxy to FastAPI.', why: 'Fast builds; same-origin proxy keeps tokens away from cross-site requests.' },
  { name: 'react-router-dom', category: 'Frontend', version: '7.x', role: 'Client-side routes, nested layouts and permission guards.', why: 'Deep links to runs and agents, with a layout shared by every page.' },
  { name: 'Vitest', category: 'Delivery and testing', version: '3.2', role: 'Unit tests for UI helpers, the quiz scorer and the SSE parser.', why: 'Runs on the Vite pipeline with the same configuration.' },
  { name: 'Swagger UI and OpenAPI 3.1', category: 'Backend API', version: 'OpenAPI 3.1', role: 'Interactive API documentation at /docs and the machine-readable /openapi.json.', why: 'Contract first: clients and the API Reference page read the same document.' },
];
