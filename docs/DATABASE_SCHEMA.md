# Database schema inventory

Based on existing migrations and initial live read-only inspection; no schema changes in this pass.

| Entity | Identity/required fields | Other data | Ownership/indexes |
|---|---|---|---|
| `organizations` | UUID id; unique slug; name/category/city/country; scores/status; timestamps | Bilingual bios, logo/color, website, phone, WhatsApp, email, address, socials, featured | Nullable `owner_client_id`; indexes on category, city, owner and score |
| `studio_projects` | UUID id; client_id/tool/title; inputs/output; timestamps | JSON input fields and generated text | Browser `client_id`; compound client/date index |

Organizations have an update-time trigger; projects are updated by application code. Original migrations supplied defaults and seed inserts. No verified score-methodology, contact provenance, review-evidence or account-owner column exists. No application-table relationship to authenticated owners currently exists.

Both tables have RLS enabled. Latest migration allows public organization SELECT, revokes direct organization writes and revokes direct Studio access; service-role access is privileged. Effective hosted grants still need privilege-predicate verification. Server handlers can bypass these restrictions.

Future account-owner columns and indexes require additive migrations with explicit grants, RLS and owner read/write policies. Only a separate user-facing profiles table, if requested, may reference the managed auth identity table under platform rules. No destructive cleanup, legacy owner reassignment or score rewrite is approved. Retention and restore procedures remain unverified.
