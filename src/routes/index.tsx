import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ScoreCard, SectionLabel } from "@/components/score-card";
import { listOrganizations } from "@/lib/orgs.functions";
import { evidenceDate } from "@/lib/score-evidence";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "M2 — Business Profiles, Stored Rankings & AI Studio" },
      {
        name: "description",
        content:
          "Business profiles, stored score evidence, and AI content drafts for businesses in Somaliland.",
      },
      { property: "og:title", content: "M2 — Digital Authority Engine" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        property: "og:description",
        content:
          "Business profiles, recorded scores and content drafts on M2.",
      },
    ],
  }),
  loader: async () => {
    const { organizations } = await listOrganizations({ data: { sort: "score_desc", limit: 200 } });
    return { organizations, retrievedAt: new Date().toISOString() };
  },
  component: HomePage,
});

const features = [
  {
    icon: "🧠",
    title: "Profile Completeness",
    desc: "See which of the 11 profile fields are present. Completeness estimates are not SEO, traffic or engagement measurements.",
  },
  {
    icon: "💰",
    title: "Score Evidence",
    desc: "Inspect stored scores, supporting profile fields, update dates and gaps in the original methodology.",
  },
  {
    icon: "🏆",
    title: "Stored Business Rankings",
    desc: "Compare recorded scores by category and city. These are directory comparisons, not national market rankings.",
  },
  {
    icon: "🤖",
    title: "AI Content Studio",
    desc: "Draft business bios, blog posts, social content and press releases with AI. Review factual claims before publishing.",
  },
  {
    icon: "🔗",
    title: "Shareable Profiles",
    desc: "Share a public profile with bilingual bios, a website link and a QR code. Private contact details stay hidden; automatic backlink generation is not available.",
  },
  {
    icon: "📊",
    title: "Dated Content Projects",
    desc: "Save Studio drafts with their dates and reopen them later. Current saved work is tied to this browser, not an account.",
  },
];

const STATUS_LABEL: Record<string, string> = { official: "Claim: official", verified: "Claim: verified", pending: "Pending", none: "Unverified" };

function HomePage() {
  const { organizations, retrievedAt } = Route.useLoaderData();
  const topRanks = organizations.slice(0, 5).map((o) => ({
    rank: organizations.filter((x) => x.trust_score > o.trust_score).length + 1,
    name: o.name, city: o.city, category: o.category, score: o.trust_score,
    status: STATUS_LABEL[o.verification_status] ?? o.verification_status,
    color: o.brand_color || "var(--primary)",
  }));
  const categories = new Set(organizations.map((o) => o.category)).size;
  const cities = new Set(organizations.map((o) => o.city)).size;
  const verified = organizations.filter((o) => o.verification_status === "verified" || o.verification_status === "official").length;
  return (
    <div>
      {/* HERO */}
      <section className="mx-auto grid max-w-7xl gap-14 px-6 py-20 md:grid-cols-2 md:px-10 md:py-24">
        <div className="animate-fade-in-up">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary-pale px-3.5 py-1.5 text-xs font-semibold text-primary">
            <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-primary" />
            M2 · Business profiles & content
          </span>

          <h1 className="mt-5 font-serif text-5xl font-bold leading-[1.05] text-ink md:text-6xl">
            M2 <em className="text-primary">Profiles.</em>
            <br />
            Recorded <em className="text-primary">Scores.</em>
            <br />
            Content <em className="italic text-gold">Studio.</em>
          </h1>

          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-muted">
            Create a shareable business profile, inspect recorded scores and draft your next piece of content.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg" className="shadow-elegant">
              <Link to="/check">Look Up a Stored Score →</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/rankings">View Rankings</Link>
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap gap-5 text-sm font-medium text-ink-muted">
            <span className="flex items-center gap-1.5">
              <span className="font-bold text-primary-light">✓</span> 100% Free to Start
            </span>
            <span className="flex items-center gap-1.5">
              <span className="font-bold text-primary-light">✓</span> No Technical Skills Needed
            </span>
            <span className="flex items-center gap-1.5">
              <span className="font-bold text-primary-light">✓</span> Recorded Score Evidence
            </span>
          </div>
        </div>

        <div className="relative hidden md:block">
          <div className="absolute -top-5 right-0 z-10 animate-float rounded-xl border border-border bg-card px-4 py-3 text-sm font-semibold text-primary shadow-soft">
            Illustrative preview
          </div>
          <div
            className="absolute bottom-5 -left-5 z-10 animate-float rounded-xl border border-border bg-card px-4 py-3 text-sm font-semibold text-gold shadow-soft"
            style={{ animationDelay: "2s" }}
          >
            Example score · Not measured
          </div>

          <ScoreCard
            business="Example Business"
            category="Banking"
            city="Hargeisa"
            initials="DH"
            score={94}
            dims={[
              { name: "SEO", value: 91 },
              { name: "Trust", value: 96 },
              { name: "AI Visibility", value: 88 },
              { name: "Backlinks", value: 93 },
            ]}
          />
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="bg-gradient-brand">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-12 text-center md:grid-cols-4 md:px-10">
          {[
            { num: String(organizations.length), label: "Stored profiles" },
            { num: String(categories), label: "Categories" },
            { num: String(cities), label: "Cities" },
            { num: String(verified), label: "Stored status claims" },
          ].map((s) => (
            <div key={s.label}>
              <div className="font-serif text-4xl font-bold text-gold-light md:text-5xl">{s.num}</div>
              <div className="mt-1 text-xs font-medium text-white/65 md:text-sm">{s.label}</div>
            </div>
          ))}
        </div>
        <p className="pb-6 text-center text-xs text-white/60">Counted from M2 records on {evidenceDate(retrievedAt)}. Seeded records, scores and status claims have not been independently verified.</p>
      </section>

      {/* FEATURES */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10">
        <div className="mb-12 max-w-2xl">
          <SectionLabel>Why M2</SectionLabel>
          <h2 className="mt-3 font-serif text-4xl font-bold leading-tight text-ink md:text-5xl">
            Built for the market <em className="text-primary">every global tool ignores</em>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            Bring business identity, recorded profile evidence and content drafts together in one workspace.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-border bg-card p-8 transition-all hover:-translate-y-1 hover:border-primary-pale hover:shadow-soft"
            >
              <div className="mb-3 text-3xl">{f.icon}</div>
              <h3 className="mb-2 font-serif text-xl font-semibold">{f.title}</h3>
              <p className="text-sm leading-relaxed text-ink-muted">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* RANKINGS PREVIEW */}
      <section className="bg-ink py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <SectionLabel className="!text-gold-light before:!hidden [&::before]:!bg-gold-light">
                Current M2 rankings
              </SectionLabel>
              <h2 className="mt-3 font-serif text-4xl font-bold text-white">
                Highest Stored Scores
              </h2>
            </div>
            <Button asChild variant="outline" className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white">
              <Link to="/rankings">View Full Rankings →</Link>
            </Button>
          </div>

          <p className="mb-5 text-sm text-primary-foreground">Source: stored M2 profile records, retrieved {evidenceDate(retrievedAt)}. Stored scores may differ from the current completeness formula; original seed methodology is undocumented. <Link to="/rankings" className="underline">Open stored rankings and evidence →</Link></p>

          <div className="hidden grid-cols-[60px_1fr_140px_100px_120px_120px] gap-4 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white/40 md:grid">
            <div>Rank</div>
            <div>Business</div>
            <div>Category</div>
            <div>Score</div>
            <div>City</div>
            <div>Status</div>
          </div>

          <div className="flex flex-col gap-2">
            {topRanks.map((r) => (
              <div
                key={r.name}
                className="grid grid-cols-[50px_1fr_80px] items-center gap-4 rounded-xl border border-white/5 bg-white/5 p-4 transition-colors hover:bg-white/10 md:grid-cols-[60px_1fr_140px_100px_120px_120px] md:px-5"
              >
                <div className="font-serif text-2xl font-bold text-gold-light">#{r.rank}</div>
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-lg font-serif text-sm font-bold text-white"
                    style={{ background: r.color }}
                  >
                    {r.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{r.name}</div>
                    <div className="text-xs text-white/40">{r.city}</div>
                  </div>
                </div>
                <div className="hidden text-sm text-white/70 md:block">{r.category}</div>
                <div className="font-serif text-2xl font-bold text-primary-light md:block">
                  {r.score}
                </div>
                <div className="hidden text-sm text-white/60 md:block">{r.city}</div>
                <div className="hidden md:block">
                  <span className="rounded-md bg-white/10 px-2.5 py-1 text-xs text-white/70">
                    {r.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-brand relative overflow-hidden px-6 py-24 text-center md:px-10">
        <div className="relative mx-auto max-w-3xl">
          <SectionLabel className="!text-gold-light">Start Today</SectionLabel>
          <h2 className="mt-3 font-serif text-5xl font-bold leading-tight text-white">
            Your business, <em className="text-gold-light">in one profile.</em>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/70">
            Create a public profile with your business details and bilingual bio. No improvement in search rankings or revenue is promised.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" className="bg-gold text-white hover:bg-gold/90">
              <Link to="/check">Look Up a Recorded Score →</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white">
              <Link to="/profile">Create Free Profile</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
