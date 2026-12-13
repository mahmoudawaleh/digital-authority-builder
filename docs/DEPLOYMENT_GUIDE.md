# Deployment guide

Existing app uses TanStack Start/Vite with edge deployment configuration. Dependencies belong in the project; secrets belong in managed settings, never browser variables or source. Generated Cloud integration/configuration files are not hand-edited.

## Current readiness
Preview compiles and public pages were smoke-tested. Preview and published app share a database; isolated staging is not established. A local preview test is not a published-runtime test. No production publish was executed during this remediation pass.

## Release checklist
1. Resolve P0/P1 security/data/critical-workflow gates and document accepted limitations.
2. Verify account providers and recovery redirect URLs through hosted configuration reads.
3. Apply additive migrations through the platform migration tool with grants/RLS and owner denial tests.
4. Verify an isolated testing approach, configured secret presence without revealing values, AI quota and safe failure handling.
5. Execute real private and public browser journeys, current vulnerability scan, accessibility and performance checks.
6. Verify backup restore, rollback, monitoring and operator responsibility.
7. Publish only after documented release approval; then test actual published SSR, endpoints and sign-in recovery.

Rollback: preserve a known-good source revision and use platform deployment controls after verification; do not assume reverting code reverts schema/data. Database rollback must be designed with additive compatibility and a verified backup; never run destructive production operations without approval.
