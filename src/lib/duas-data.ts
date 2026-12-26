import duasData from "@/data/duas.json";

export interface Dua {
  id: number;
  arabic: string;
  repeat: string;
  reference: string;
}

export interface DuaCategory {
  id: number;
  title: string;
  audioUrl: string;
  duas: Dua[];
}

export const duaCategories = duasData as DuaCategory[];

export function getDuaCategoryById(id: number): DuaCategory | undefined {
  return duaCategories.find((c) => c.id === id);
}

/**
 * Parses the "repeat" field which may be a number, "1", "3", "100"
 * or an Arabic descriptor.
 */
export function parseRepeat(repeat: string): number {
  const n = parseInt(repeat, 10);
  if (!isNaN(n) && n > 0) return n;
  return 1;
}

/**
 * A unique meta description for a dua category page.
 *
 * Every one of these pages used to share one sentence with the title swapped
 * in, which gave Google 132 near-identical descriptions. Search Console shows
 * people search these duas by their exact name ("دعاء دخول السوق", 90
 * impressions), so the description leads with the dua's own words - the thing
 * the searcher is looking for - rather than a template.
 */
export function duaCategoryDescription(cat: DuaCategory): string {
  const first = cat.duas[0]?.arabic ?? "";
  const text = first
    // The source wraps hadith text in doubled parentheses and brackets.
    .replace(/[(){}[\]]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const count =
    cat.duas.length === 1
      ? "ذكرٌ واحد"
      : cat.duas.length === 2
        ? "ذكران"
        : `${cat.duas.length} أذكار`;

  const head = `${cat.title} كما ورد في حصن المسلم`;
  if (!text) return `${head} - ${count} بنصها العربي ومصدرها.`;

  const room = 158 - head.length - 3;
  let body = text;
  if (body.length > room) {
    body = body.slice(0, room);
    const cut = body.lastIndexOf(" ");
    if (cut > room * 0.6) body = body.slice(0, cut);
    body = `${body.trimEnd()}…`;
  }
  return `${head}: ${body}`;
}
