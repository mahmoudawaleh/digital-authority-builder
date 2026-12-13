# Data governance and metric definitions

Database rows are the system of record for profiles and saved drafts, not proof of business truth. Source lineage: original migration seeds or editor fields. Verification reviewer/date/documents and original score publication evidence are absent. Private generated drafts require account-based access before production.

| Metric | Formula/source | Freshness and limits |
|---|---|---|
| Filled profile fields | Count nonblank values among 11 shared evidence fields | Derived from fields available at retrieval/edit; not accuracy |
| Completeness | round(filled / 11 × 100) | Form estimate or saved field; may differ historically |
| Calculated score | min(100, 40 + round(completeness × 0.5)) | Completeness-only; a full profile yields 90 |
| Stored score | organizations.trust_score | Seed values may not match current formula |
| Rank | 1 + number of higher stored scores | Ties share rank; cohort depends on filters/limit |
| Profile/category/city counts | Returned database rows/distinct category/city | Homepage capped at 200 returned records |
| Studio totals | Project rows matched by current browser ID | Not securely account-owned; no visitor analytics |

Business/operator responsibility for data accuracy is not yet formally assigned. No actual SEO/backlinks/AI reach, revenue losses, visitor counts or QR-scan metrics are measured. Proposed analytics need dedicated event collection and documented reporting windows before display.

Exports: current vCard contains contact data; generated drafts can be reopened in Studio. Retention, deletion, account closure, export authorization, correction rights and backup retention require owner decisions and verified operations. Do not delete historical records or silently rewrite scores to improve apparent maturity.
