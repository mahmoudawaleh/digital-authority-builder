# Frontend architecture

TanStack Start file routes in `src/routes` own pages and leaf metadata. The root provides shared header/footer, QueryClientProvider and notifications. TanStack Router is the only router. React state controls local forms; existing directory loaders and server functions supply persisted data. Browser storage is read after hydration.

UI primitives live in `src/components/ui`. Score derivation lives in browser-safe `score-evidence.ts`, rendered by the shared evidence view. `organization-lookup.ts` matches stored name/website fields without crawling or scoring. The score lookup page uses the existing organization list, up to 200 alphabetical rows, and reports that ceiling. It provides loading, empty and failure states instead of synthetic results.

Account routes and private queries must be migrated together after the profile-data decision. Preserve existing URL paths and sharing links. Never call a protected function from a public SSR loader. Current browser-ID workspace ownership remains a known risk, not an accepted long-term architecture.
