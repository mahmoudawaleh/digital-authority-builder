import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScoreEvidenceButton } from "@/components/score-evidence";
import { listOrganizations, type OrgRow } from "@/lib/orgs.functions";
import { lookupOrganizations } from "@/lib/organization-lookup";
import { evidenceDate } from "@/lib/score-evidence";

export const Route = createFileRoute("/check")({
  head: () => ({
    meta: [
      { title: "Stored Score Lookup — M2 Business Profiles" },
      { name: "description", content: "Find a business's stored M2 score by name or website, with source fields and update dates. No external website audit is performed." },
      { property: "og:title", content: "Stored Score Lookup — M2" },
      { property: "og:description", content: "Look up recorded business scores and inspect their supporting evidence." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CheckPage,
});

function CheckPage() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<OrgRow[] | null>(null);
  const [retrievedAt, setRetrievedAt] = useState<string | null>(null);
  const [searched, setSearched] = useState("");
  const [limited, setLimited] = useState(false);
  const requestId = useRef(0);

  const search = async (event: React.FormEvent) => {
    event.preventDefault();
    const query = input.trim();
    if (!query) return;
    const current = ++requestId.current;
    setLoading(true);
    setError(null);
    setResults(null);
    setSearched(query);
    try {
      const { organizations } = await listOrganizations({ data: { sort: "alpha", limit: 200 } });
      if (current !== requestId.current) return;
      setResults(lookupOrganizations(organizations, query));
      setLimited(organizations.length === 200);
      setRetrievedAt(new Date().toISOString());
    } catch {
      if (current === requestId.current) setError("Couldn’t retrieve business records. Please try again.");
    } finally {
      if (current === requestId.current) setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-6 py-16 md:px-10 md:py-20">
      <h1 className="font-serif text-4xl font-bold text-foreground md:text-5xl">Stored Score Lookup</h1>
      <p className="mt-4 text-base leading-relaxed text-muted-foreground">
        Find a recorded business score and its supporting fields. These scores are not independent measurements of SEO, traffic or AI visibility.
      </p>
      <form onSubmit={search} className="mt-8 space-y-2">
        <label htmlFor="business-lookup" className="text-sm font-semibold">Business name or website</label>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input id="business-lookup" type="text" required maxLength={200}
            placeholder="Telesom or telesom.com" value={input}
            onChange={(event) => setInput(event.target.value)}
            className="min-w-0 flex-1 rounded-md border border-input bg-card px-4 py-3 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
          <Button type="submit" size="lg" disabled={loading || !input.trim()}>
            <Search className="h-4 w-4" /> {loading ? "Searching…" : "Look up score"}
          </Button>
        </div>
      </form>
      <p className="mt-4 text-sm text-muted-foreground">Source: stored M2 profiles. No external website audit is performed; seeded records and verification labels lack independent supporting evidence.</p>
      {loading && <p role="status" className="mt-8 text-muted-foreground">Retrieving recorded profiles…</p>}
      {error && <p role="alert" className="mt-8 text-destructive">{error}</p>}
      {results !== null && <section className="mt-10" aria-live="polite" aria-label="Lookup results">
        <h2 className="font-serif text-2xl font-semibold">{results.length} {results.length === 1 ? "match" : "matches"} for “{searched}”</h2>
        <p className="mt-2 text-xs text-muted-foreground">Retrieved {evidenceDate(retrievedAt)}. {limited ? "Search covers the first 200 alphabetical records, not the entire directory." : "Search covers the returned directory records."}</p>
        {results.length === 0 && <p className="mt-6 text-muted-foreground">No recorded business matched this name or website. No score was generated.</p>}
        <div className="mt-5 space-y-3">
          {results.map((organization) => <article key={organization.id} className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border bg-card p-5">
            <div className="min-w-0 flex-1 basis-40">
              <Link to="/p/$slug" params={{ slug: organization.slug }} className="break-words font-semibold text-foreground hover:underline">{organization.name}</Link>
              <p className="mt-1 text-sm text-muted-foreground">{organization.category} · {organization.city}</p>
              <p className="mt-2 text-xs text-muted-foreground">Profile updated {evidenceDate(organization.updated_at)}</p>
            </div>
            <div className="text-right"><p className="font-serif text-3xl font-bold text-primary">{organization.trust_score}<span className="text-base text-muted-foreground">/100</span></p><p className="text-xs text-muted-foreground">Stored score</p></div>
            <ScoreEvidenceButton organization={organization} retrievedAt={retrievedAt} />
          </article>)}
        </div>
      </section>}
      <div className="mt-10"><Button asChild variant="outline"><Link to="/rankings">Browse all recorded rankings</Link></Button></div>
    </div>
  );
}
