# Roles and permissions

## Current state
Visitors can read organizations. Workspace operations use a browser-local identifier submitted by the caller. There is no verified account role or tenant boundary. The privileged organization update handler does not enforce ownership. Direct table RLS does not make these handlers secure.

## Required model
| Actor | Allowed | Denied |
|---|---|---|
| Visitor | Read safe public profile columns and score evidence | Private projects, profile writes, ownership identifiers |
| Signed-in owner | Create/edit own profiles; read/save/update/delete own projects | Another owner's data and assignment of verification/admin privileges |
| Reviewer (future) | Review requests only through independently granted permissions | Self-assigning role from editable metadata |

Account profile fields are awaiting the user's answer. Store any future privileged role separately from editable profile data. Verify authorization in every server handler, and enforce owner policies on private tables. Test anonymous, owner and second-owner requests separately. Do not auto-claim legacy rows from caller-supplied browser IDs. These are planned rules, not implemented protection.
