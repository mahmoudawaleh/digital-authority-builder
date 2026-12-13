# QA test plan

Status definitions: PASS means executed with observed expected result; FAIL means executed mismatch; BLOCKED names a dependency; NOT TESTED means no execution. Always record linked requirement, preconditions, steps, expected/actual, evidence and defect ID.

| ID | Requirement | Scenario/expected | State |
|---|---|---|---|
| LOOKUP-01 | R-03 | Search Telesom; stored 91, correct business and source dialog | Execute real browser |
| LOOKUP-02 | R-03 | Website URL normalizes to exact stored host; unknown input yields no generated score | Unit + browser |
| AUTH-01 | R-04/05 | Anonymous and second owner denied private reads/writes | Blocked on account implementation |
| PROFILE-01 | R-04 | Controlled owner saves → public readback → dashboard; update survives refresh | Blocked on account implementation |
| STUDIO-01 | R-05/06 | Real generation → save → dated list → reopen/update; cancel and provider failure | Blocked on secure account/AI implementation |
| FILTER-01 | R-01 | Category/city/status/sort/search combinations; tie ranks preserved | Wider browser verification pending |
| SHARE-01 | R-11 | QR points to real URL; safe vCard values/download | Not tested |
| UI-01 | R-08 | All routes at 320/390/768/1280/1600; keyboard labels/focus/dialogs/reduced motion | Partial checks only |
| OPS-01 | R-10 | Published security/health, restore drill and documented rollback | Not tested |

Use existing Bun/node:test unit files and Playwright. For mutating flows use an explicitly controlled test account and real stored data; do not treat mocks or signed-out states as end-to-end success. Screenshot files in `/tmp` are transient; record findings in repository documents. Keep dependency, accessibility and performance evidence distinct from page-opening checks.
