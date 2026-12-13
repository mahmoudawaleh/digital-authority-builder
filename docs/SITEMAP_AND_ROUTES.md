# Sitemap and route specifications

Current navigation: Home → Rankings / Card → Profile / Dashboard / AI Studio / Projects / Pricing. Header and footer are shared. No real account guard currently exists; generated auth helpers alone are not a guard.

| Path | Purpose and main view | Current access | Primary action | Dependency |
|---|---|---|---|---|
| `/` | Product summary and directory preview | Public | Open directory/profile editor | Organization list |
| `/rankings` | Search/filter stored scores with evidence | Public | Open profile or evidence | Organization list |
| `/p/$slug` | Business identity, bios, contacts and QR | Public | Contact/download vCard | Organization by slug |
| `/check` | Replace fixed demonstration with stored-record lookup | Public | Search recorded business/website | Organization list |
| `/profile` | Business editor and completeness estimate | Public UI; browser ID writes currently | Save profile | Owner list/upsert functions |
| `/dashboard` | Owned profile, stored rank and project counts | Public UI; browser ID currently | Edit/refresh | Dashboard function |
| `/studio` | AI tool inputs, streaming output and saving | Public UI currently | Generate/save | AI endpoint/project functions |
| `/projects` | Dated generated drafts | Public UI; browser ID currently | Reopen/delete | Project functions |
| `/pricing` | Existing commercial plan display | Public | Currently links to profile; not real trial/sales | No billing integration |
| `/api/studio/generate` | Streaming HTTP contract | No explicit handler auth | POST generation | AI Gateway |
| `/api/health` | Application/database/key-presence diagnostics | Handler has no explicit auth | GET check | Database/config |

## Planned access and presentation

Keep discovery and shareable profiles public. Account-only workspace pages move under a managed authenticated layout while retaining their visible URL paths. Do not implement that migration until the account-profile question is answered. Server handlers independently enforce identity and ownership; a UI guard is not authorization.

Every content route owns a unique title, description, OG title/description/type and Twitter card. Absolute meaningful HTTPS profile images may appear in both OG and Twitter tags; do not add relative or placeholder images. Remove unsupported verification claims from metadata as well as visible copy.

Phone: stacked inputs and readable result rows; no horizontal page scroll. Desktop: constrained workspace columns, filter row and dense results. Error: meaningful retry/not-found state; no empty placeholder pages. Future About/Privacy/Contact pages require genuine content and contact/policy decisions before linking them.