type LookupRecord = { name: string; website: string | null };

function websiteHost(value: string): string | null {
  if (!value.includes(".")) return null;
  try {
    const url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    return url.hostname.toLowerCase().replace(/^www\./, "");
  } catch {
    return null;
  }
}

// Reads only stored identity fields; this is not a crawl or a scoring engine.
export function lookupOrganizations<T extends LookupRecord>(rows: T[], query: string): T[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return [];
  const host = websiteHost(needle);
  return rows.filter((row) => row.name.toLowerCase().includes(needle) ||
    (host !== null && row.website !== null && websiteHost(row.website.trim()) === host));
}