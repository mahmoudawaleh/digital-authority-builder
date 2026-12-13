# Backup and recovery

No backup schedule, retention, point-in-time recovery capability, restore drill, recovery objective or rollback readiness was verified. Do not claim them from platform availability alone.

Required pre-release procedure: inventory application tables and private-data access; inspect hosted backup capabilities; agree retention and recovery-time/data-loss objectives with the operator; restore a selected backup into an isolated environment; verify organizations/project counts, relationships, permissions and real application readback; record duration, errors, owner and evidence. Do not restore over the shared production backend to test recovery.

Code rollback and data restore are separate. Additive migrations must preserve compatibility until old code is no longer in use. Capture incident scope, stop unsafe writes, preserve evidence and apply the approved recovery path. Public contact data, private drafts and secret material require appropriate access and redaction during exports. All procedures here are requirements, not executed recovery evidence.
