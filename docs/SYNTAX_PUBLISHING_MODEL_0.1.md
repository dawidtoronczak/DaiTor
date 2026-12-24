# SYNTAX Controlled Publishing Model 0.1

Status: release and content-publication policy for SYNTAX 0.4.

## 1. Separate software delivery from knowledge publication

SYNTAX has two distinct publication tracks:

1. **Application release** — Android APK and Web/PWA build.
2. **Knowledge publication** — selected workspace/Complex snapshot exposed to Shared or Public audiences.

Approval of one track never implies approval of the other.

## 2. Application release states

`DRAFT → BUILT → TESTED → CANDIDATE → APPROVED → PUBLISHED → SUPERSEDED`

- DRAFT: source changes are in progress.
- BUILT: CI produced immutable artifacts and build metadata.
- TESTED: required automated checks passed.
- CANDIDATE: exact artifact digest is staged for review.
- APPROVED: authorized publisher approved this exact commit and digest.
- PUBLISHED: stable manifest points to the approved artifact.
- SUPERSEDED: a newer approved release replaced it; artifact remains available for rollback.

Any source or artifact change after approval returns the candidate to DRAFT/BUILT and requires fresh validation.

## 3. Knowledge publication states

`PRIVATE → SHARED_CANDIDATE → SHARED`
and separately
`PRIVATE → PUBLIC_CANDIDATE → PUBLIC`

A candidate is an immutable snapshot with:
- workspace and selected resource IDs;
- included dependency closure (explicitly reviewed);
- excluded/private resource list;
- schema version and snapshot revision;
- provenance and source references;
- content digest;
- creator, reviewer and approval timestamp.

Publishing a Complex must not automatically expose every linked object. Dependency closure is shown to the publisher for review; sensitive or private dependencies can block publication.

## 4. Approval record

Approval binds:
- approver identity and role;
- target audience/channel;
- exact commit or snapshot revision;
- SHA-256 digest;
- validation report;
- timestamp and optional rationale.

Approval is invalid if any bound value changes. The system must not silently repoint a public URL to unreviewed content.

## 5. Preview and Stable

- Preview is automatically built and may be available only to authorized testers.
- Stable requires explicit approval.
- Public Web publication also requires explicit approval.
- GitHub Actions artifacts are temporary CI outputs, not the canonical permanent update endpoint.
- Stable Android updates require a signed manifest and APK signed with the same release certificate as the installed application.
- Debug APKs remain separate from production package identity and signing.

## 6. Rollback

Rollback selects a previously approved artifact/snapshot. It does not rewrite or delete the audit log. Data schema rollback is not assumed to be safe; database migrations must be forward-compatible or have a separately tested restore strategy.

## 7. Required gates

- Automated tests and build checks pass.
- Artifact digest and manifest agree.
- Signing identity/package ID are verified for Android.
- Permission and privacy review passes for Shared/Public knowledge.
- Approval is explicit and recorded.
- Published artifact/snapshot is immutable and retrievable.
- Rollback target is available and documented.
