# API and internal service contracts

## HTTP
| Endpoint | Method | Request | Response | Current limits/auth |
|---|---|---|---|---|
| `/api/studio/generate` | POST | `{tool, inputs}`; bio/blog/social/press/compare | Streamed text; unknown tool 400; Gateway 402/429 propagated; other provider errors 500 | No explicit handler identity/size/quota controls; unsafe upstream error detail risk |
| `/api/health` | GET | None | JSON overall status, timestamp, application/DB/key-presence checks; down 503 | Handler has no explicit auth; DB errors may expose details |

These internal paths' published hosting exposure must be verified rather than assumed. Do not relocate streaming to an auth-bypassing public prefix without an explicit caller check.

## Internal functions
- listOrganizations: optional category/city/status/name filters, score/alpha sort, 1–200 limit; returns organization array.
- getOrganizationBySlug: nonempty slug; row or null.
- getOrganizationsByOwner/getDashboard: caller-supplied nonempty browser owner ID; organization list or dashboard totals/ranks.
- upsertOrganization: bounded name/bios and optional ID/contact fields; returns saved organization. No authenticated ownership enforcement.
- Studio list/get/save/delete: client ID 8–80 chars; UUID where needed; tool enum; title ≤200, each input ≤5000, output ≤60000. Functions constrain rows by client ID, not signed-in identity.

Internal calls use TanStack serialization, not manually fetched function URLs. No API-key product, public OpenAPI contract, idempotency token, quota or API version guarantee is implemented. Requirements: validate request shape/size, verify identity/ownership, redact failures, define durable usage policy and test interruption/expired-session behavior before release.
