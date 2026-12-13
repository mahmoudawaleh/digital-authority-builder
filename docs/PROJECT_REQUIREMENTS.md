# M2 requirements register

Scope: existing M2 directory, business profiles, stored score evidence and AI Studio. Preserve TanStack Start, working features and all records. This is a remediation specification, not a new marketplace or institutional system.

Target users: visitors looking for business contact information; business operators maintaining a shareable profile; content creators generating and reopening drafts. Verification reviewers are a proposed role pending an approved evidence policy. The primary outcome is useful public profile discovery, not a claimed search-engine ranking improvement.

| ID | Requirement | Priority | Responsible role | Acceptance criteria | Status |
|---|---|---|---|---|---|
| R-01 | Public discovery | P1 | Engineering | Name/category search and city/category/status filters return matching stored records; tied scores share ranks | Existing; wider flow QA pending |
| R-02 | Score provenance | P1 | Engineering | Stored score, completeness formula, source fields, retrieval date and missing evidence are exposed | Existing; 4 unit tests passed |
| R-03 | Truthful score lookup | P1 | Engineering | A lookup returns matching stored profiles or an honest empty/error state; never a fixed score or fabricated audit | To implement |
| R-04 | Account-owned profiles | P1 | Engineering | Owner can create/edit; another user and anonymous caller cannot mutate that row | Blocked on account-profile decision |
| R-05 | Private saved projects | P1 | Engineering | Real generated content saves with dates, reopens and updates only for its authenticated owner | Ownership remediation required |
| R-06 | Bounded AI generation | P1 | Engineering | Authorized request streams real output; malformed/oversized requests and exhausted usage are rejected safely | Pending account and usage design |
| R-07 | Truthful business claims | P1 | Product owner + Engineering | No unsupported verification, search/revenue or commercial availability promises are presented as fact | Remediation pending |
| R-08 | Accessible mobile use | P1 | Engineering | All pages fit 320–1600+ widths; navigation and forms have labels, keyboard focus and usable errors | Partial layout QA only |
| R-09 | Recovery | P1 | Engineering | Sign-in/recovery and service errors have tested recovery paths without private-state leakage | Pending authentication |
| R-10 | Operational release gates | P1 | Operator + Engineering | Restore, rollback, monitoring and permission tests have evidence; no unresolved P0/P1 defect | Not verified |
| R-11 | Contact and sharing | P2 | Engineering | Public link, QR and vCard work with real contact values and safe escaping | Implemented; downloads not tested |
| R-12 | Localization/OCR/scan analytics | P2 | Product owner + Engineering | Define and independently verify each engine before advertising availability | Backlog |

## Boundaries and assumptions

No automatic claim of legacy rows, deletion of seeded data, billing activation, fabricated legal authority, invented contact information or product repositioning. Verification policy, legacy claims, real commercial terms and retention require owner decisions. A database count proves only that rows exist. Existing seeded scores are preserved as stored values, not reinterpreted as measured SEO.

Success for this remediation: a controlled account completes profile save → public read → dashboard readback and AI generation → save → reopen → update; cross-owner tests deny access. Availability, latency and recovery budgets must be measured and agreed, not represented as existing guarantees.