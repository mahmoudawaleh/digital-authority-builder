# Security and privacy

Release status: **DO NOT RELEASE as production-ready**. See the defect register for ownership gaps.

Current database restrictions prevent direct anonymous Studio reads/writes, but privileged server functions accept browser ownership IDs. IDs are not authenticated credentials. Public organization endpoints return ownership fields alongside public contacts. AI requests have insufficient handler validation/abuse safeguards. Public diagnostic errors may expose internal details. A current vulnerability scan has not been executed in this pass.

Never expose private keys, provider credentials, stack traces or private projects. Account passwords remain managed by Lovable Cloud, not application tables. Use identity checks, least-privilege reads, owner RLS and safe error messages. Reviewer privileges cannot derive from editable user metadata.

Data: business/contact fields, generated drafts and browser identifiers. QR generation currently uses an external QR service and transmits the profile URL; this dependency needs disclosure/review. No analytics consent/retention implementation is established. Real operator identity, contact details and privacy/retention policies are unresolved; this document is engineering risk guidance, not a published privacy policy or legal-compliance certification.

Verification: unit tests and public browser checks only in this pass. Authorization attacks, expiry, CSRF/XSS review, hosted security headers/TLS, file safety and dependency scan remain required before release.
