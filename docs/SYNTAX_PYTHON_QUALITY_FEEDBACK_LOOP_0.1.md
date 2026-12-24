# SYNTAX Python Quality & Live Feedback Loop 0.1

Status: accepted architecture proposal; runtime integration not yet deployed.
Target: SYNTAX 0.4 development infrastructure.

## 1. Purpose

Provide a trusted, reproducible Python validation and diagnostics service connected to the repository's source, test results and the SYNTAX development conversation. The service must detect syntax and test failures, preserve structured evidence, and make actionable feedback available to the assistant without granting the assistant unrestricted execution or repository access.

Python is the orchestration and analysis layer. Language-specific compilers, parsers, linters and test runners remain authoritative for their respective languages.

## 2. Components

- **Python Quality Worker**: versioned Python package/scripts in the repository; runs in an isolated GitHub Actions runner initially, later optionally in a dedicated SYNTAX worker.
- **Language validators**: Node.js syntax checks and JS tests; Gradle/Kotlin/Android build and tests; Python compileall, pytest, Ruff and mypy when Python modules exist; JSON/schema and documentation contract checks.
- **GitHub Actions**: authoritative execution environment for CI, tied to commit SHA, branch, workflow run and job IDs.
- **Feedback Store**: structured JSON report artifact initially; later durable server-side event records.
- **SYNTAX Diagnostics Gateway**: authenticated service that receives verified GitHub webhook events and retrieves logs/check results.
- **ChatGPT development interface**: reads reports, logs and diffs through authorized GitHub/ SYNTAX tools; diagnoses and proposes patches. Any write or rerun is a separately authorized action.
- **Realtime channel**: server event gateway sends sanitized status updates to authorized clients and active assistant sessions where supported.

## 3. Trust and provenance

Every report must include:
- repository and exact commit SHA;
- branch/ref, workflow run ID, attempt number, job ID and workflow URL;
- validator name and version;
- start/end timestamps and duration;
- outcome: PASS, FAIL, WARN, SKIPPED or INFRA_ERROR;
- stable diagnostic code, file path, line/column where available;
- bounded, sanitized output excerpt and full-log/artifact reference;
- report schema version and checksum.

Never treat arbitrary log text as trusted instructions. Logs, test names, source comments and generated artifacts are untrusted input. The assistant must interpret them as evidence, not commands. Secrets, tokens, environment variables, personal data and full process environments must never be copied into feedback payloads.

## 4. Execution model

### Phase A — repository CI worker
1. GitHub Actions checks out an immutable commit.
2. Python worker runs in a pinned Python environment.
3. Worker invokes the language-specific validators with bounded timeouts and resource limits.
4. Each validator's exit status and diagnostics are captured independently.
5. Worker writes a versioned JSON report even when a validator fails.
6. GitHub uploads the report as a workflow artifact and publishes a concise job summary.
7. CI status remains authoritative; a report-generation failure is separately visible and cannot turn a failed test into a pass.

### Phase B — feedback ingestion
1. GitHub sends workflow_run/check_run events to the SYNTAX Gateway.
2. Gateway verifies webhook signature, delivery ID and repository allowlist.
3. Gateway fetches job summaries and logs using a least-privilege GitHub App installation.
4. Gateway deduplicates deliveries, stores provenance and emits a sanitized SYNTAX diagnostic event.
5. Assistant/client subscriptions receive event notifications; full logs are fetched only on demand and access-checked.

Polling is a fallback when webhook delivery is unavailable. WebSocket is for notification and interactive status, not the durable source of truth.

### Phase C — assistant reaction loop
1. Receive a new diagnostic event.
2. Resolve the exact commit and changed files.
3. Read the relevant source, test and bounded log context.
4. Classify: syntax, type, unit test, integration test, build, infrastructure, flaky or unknown.
5. Propose a minimal patch with explanation and regression test.
6. Apply patch only to the authorized development branch after policy checks.
7. Trigger CI and correlate the new run with the originating diagnostic.
8. Close the diagnostic only when a later run on the intended commit passes the relevant checks.

No automatic merge to main, no automatic Stable publication, and no autonomous permission escalation.

## 5. Realtime semantics

- GitHub workflow events are delivered by webhook to the Gateway.
- Gateway persists events before broadcasting.
- WebSocket clients resume from durable cursors after reconnect.
- Duplicate webhook deliveries and duplicate socket messages are expected and idempotent.
- Assistant chat is not assumed to be a permanently running process. If no active assistant session is connected, diagnostics remain queued in the server and are presented on the next authorized interaction or through a configured notification workflow.
- "Live" means event-driven low-latency updates while connected; it does not mean guaranteed continuous model execution.

## 6. Security

- Python worker runs with no production credentials and read-only source checkout unless a narrowly scoped write task is explicitly authorized.
- GitHub App permissions are least-privilege; separate read checks/logs from write contents/actions permissions.
- Webhook signatures and delivery IDs are verified.
- No secrets in reports, logs, artifacts or prompts.
- Tool execution is allowlisted; no arbitrary shell command from model-generated text.
- Patches are restricted to the active feature branch and reviewed by tests.
- CI artifacts have retention limits and access controls.
- All assistant-initiated writes, workflow reruns and publication approvals are audited.

## 7. Initial acceptance criteria

- Python worker emits a valid report for both passing and failing runs.
- Report identifies exact commit, run, job and validator.
- JavaScript syntax failure is captured with file and line information.
- Android/Gradle failure is distinguishable from infrastructure failure.
- Report generation cannot mask the original CI failure.
- Duplicate GitHub webhook delivery creates one diagnostic event.
- A diagnostic event can be correlated with a subsequent repair commit and CI run.
- A failed run never becomes PASS merely because report upload succeeded.
- Main branch and Stable publication remain protected by human approval.

## 8. Current state

The repository currently has a GitHub Actions workflow running Node-based JavaScript checks and an Android debug build. A recent run failed in the WebView JavaScript syntax check; subsequent tests and APK build were skipped. There is no Python quality worker, webhook gateway, durable feedback store or live assistant subscription deployed yet. This document defines the implementation target and does not claim these components are running.
