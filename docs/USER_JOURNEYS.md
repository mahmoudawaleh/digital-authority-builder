# User journeys and recovery

## Visitor → recorded score → profile

Visitor enters a name or website on `/check`; blank input is rejected, loading is announced, matching stored profiles are returned with actual saved scores and evidence. No match is an explicit empty state, not a generated score. Failure is a retryable error, not a stale result. Visitor opens `/p/$slug` to inspect bios/contact details. Historical seed claims remain unverified; no measurement or automatic ownership claim is implied. This read-only flow changes no business data.

## Operator → profile save → dashboard (planned secure flow)

Operator signs in, enters validated fields, saves and receives a real success notification only after persistence. Server validates identity and ownership. New row receives authenticated owner, saved completeness and score; user sees public readback and dashboard data. Validation failures retain form input; permission failures do not claim success; expired sessions prompt sign-in. Legacy data is not automatically assigned to the caller. Test create/update, refresh, history and cross-owner denial.

## Creator → AI stream → dated project → reopen

Creator selects tool and supplies facts. Authorized bounded request streams output; generating state and cancellation are visible. Provider errors produce safe messages, not raw upstream bodies or fabricated content. Save persists actual output and inputs with timestamps; reopen restores them; update changes only the owned project. A failed save leaves the draft visible and retryable. Current implementation uses browser IDs and is not a secure account flow yet.

## Verification review (not implemented)

Requester supplies agreed evidence, reviewer checks it and records a decision/audit trail with expiry and appeal policy. Reviewer identity and authority must be established before this journey exists. Seeded `verified`/`official` values are not evidence of this process.