# SYNTAX Hosted Agent Runtime — deployment bootstrap 0.1

## Hosting decision

Primary zero-cost candidate: Oracle Cloud Infrastructure Always Free Linux VM, subject to eligibility and regional capacity. Deployment uses portable Docker Compose and is not OCI-specific. Keep resources within Always Free quotas; configure budget alerts and do not enable paid resources without OWNER approval.

Alternatives:
- Render Free: unsuitable for continuous workers; free web services sleep after 15 minutes idle and free background workers are unavailable.
- Cloudflare Workers/Queues: useful for webhooks and short event consumers, not a general persistent Python process.
- Google Cloud Free: small Compute Engine allowance is limited to selected US regions.
- Koyeb Free: constrained preview web service, not a production worker.

## Current implementation

This bootstrap provides an authenticated HTTP API, SQLite task/event storage, task creation, event cursor polling, Docker image, persistent volume and health endpoint. A task is persisted with status WAITING_AGENT_BACKEND. This does not yet invoke an LLM, spawn autonomous model agents, or claim continuous AI execution.

## Deploy on a Linux VM

1. Create an eligible Always Free VM in the Oracle home region. Verify the shape is marked Always Free before provisioning.
2. Configure firewall/security-list rules. Do not expose port 8080 publicly; expose SSH only during setup and later HTTPS through a reverse proxy.
3. Install Docker Engine and Compose plugin from the vendor's official repository.
4. Clone this repository and enter infra/agent-runtime.
5. Create .env with a cryptographically random SYNTAX_RUNTIME_TOKEN. Keep it out of Git and Android assets.
6. Run docker compose up -d --build; verify docker compose ps and /health locally.
7. Add TLS reverse proxy (Caddy or Nginx) and expose HTTPS only. Keep the API token server-side; later replace the bootstrap token with per-principal OAuth/JWT credentials.
8. Back up the SQLite volume and test restore before real user data is stored.

## API

- GET /health — public liveness.
- GET /v1/tasks — bearer token required.
- GET /v1/events?after=<sequence> — bearer token required; durable cursor polling.
- POST /v1/tasks — bearer token required; create a task.
- POST /v1/tasks/<task_id>/events — bearer token required; append an event.

The initial token is a deployment bootstrap, not the final multi-identity authorization system. Do not put it in APK/WebView JavaScript. A server-side gateway must authenticate OWNER, CHATGPT_AGENT and GITHUB_INTEGRATION separately and enforce scopes.

## Next integrations

1. Per-principal identity and scoped grants with revocation.
2. Scheduler/worker leases, heartbeats, retries, checkpoints and idempotency.
3. Model adapter (local model or provider API) with explicit budget/rate limits.
4. WebSocket gateway plus event cursor replay.
5. Android Room sync and Live Active Work UI.
6. Signed GitHub webhooks and CI feedback ingestion.

No public deployment is performed by this repository change. Provisioning requires the OWNER's cloud account and explicit approval.
