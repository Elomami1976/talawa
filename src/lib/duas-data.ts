import duasData from "@/data/duas.json";
import { MERGED_DUA_CATEGORIES } from "./dua-merges";
import type { Dua, DuaCategory } from "./dua-types";

export { parseRepeat } from "./dua-types";
export type { Dua, DuaCategory } from "./dua-types";

export const duaCategories = duasData as DuaCategory[];

export function getDuaCategoryById(id: number): DuaCategory | undefined {
  return duaCategories.find((c) => c.id === id);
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

export { MERGED_DUA_CATEGORIES };

/** The category that now serves this id, or the id itself. */
export function getDuaMergeTarget(id: number): number {
  return MERGED_DUA_CATEGORIES[id] ?? id;
}

/** Categories folded into this one, in their original order. */
export function getAbsorbedDuaCategories(id: number): DuaCategory[] {
  return Object.entries(MERGED_DUA_CATEGORIES)
    .filter(([, target]) => target === id)
    .map(([source]) => getDuaCategoryById(Number(source)))
    .filter((c): c is DuaCategory => Boolean(c))
    .sort((a, b) => a.id - b.id);
}

/** Categories that still have their own URL. */
export const visibleDuaCategories: DuaCategory[] = duaCategories.filter(
  (c) => !(c.id in MERGED_DUA_CATEGORIES)
);
