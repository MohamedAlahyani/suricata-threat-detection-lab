export type SearchEntry = { title: string; href: string; description: string };

export function searchEntries(entries: SearchEntry[], query: string) {
  const tokens = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return entries.filter(({ title, href, description }) => {
    const text = (title + " " + href + " " + description).toLowerCase();
    return tokens.every((token) => text.includes(token));
  });
}
