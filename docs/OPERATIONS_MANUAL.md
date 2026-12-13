# Operations manual

Current support path/operational owner and escalation responsibilities are unresolved. Do not publish invented contacts. Review the defect register before any release or feature announcement.

Routine checks: application/public pages; actual signed-in create/read/update flow; AI success/failure/usage; safe health response; database permissions and current vulnerability report. Health key presence is not AI generation availability. Maintain redacted diagnostics and never disclose session tokens or private content in logs/screenshots.

Incident workflow: identify impact → preserve evidence → contain unsafe writes/usage → determine safe rollback/recovery → verify repaired user flow → record cause and prevention. Do not manipulate live customer records during QA. Use controlled test accounts for mutations.

Data requests: verify requester identity before export/deletion; apply an agreed retention policy and record authorized actions. No account deletion/export policy or automated retention exists yet. Production operation remains blocked on authentication/ownership, critical tests and verified backup/recovery.
