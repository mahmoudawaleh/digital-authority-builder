# Backend architecture

App-internal logic uses TanStack `createServerFn` in `src/lib`; streaming and health checks use HTTP server routes. Runtime uses Web APIs on the edge; Node-only process/native-image packages are unsuitable. Lovable Cloud persists organizations and Studio projects, and Lovable AI supplies generated content.

## Current boundaries
- Organization list/by-slug: unauthenticated handlers using a privileged client and all columns.
- Owner list/upsert/dashboard: caller-supplied browser ownership identifier; privileged database access.
- Studio list/by-id/save/delete: browser-ID predicate, not authenticated identity.
- AI stream: direct Gateway request, no explicit handler identity check, no bounded request schema or durable quota.
- Health: DB read and AI key-presence check; key presence does not test generation.

## Remediation
Public reads need safe projections and least privilege. Private operations need verified session middleware and owner RLS, with bearer attachment registered client-side. External/public HTTP handlers verify callers before privileged work. Usage counters must be durable, not in-memory edge globals. Preserve data and verify denial tests before exposing the new owner workflow. No backend changes were applied during the initial audit/truthfulness pass.
