/**
 * Types and pure helpers for duas, with no import of duas.json.
 *
 * Client components must import from here, not from duas-data. dua-card.tsx is
 * a client component; when it pulled parseRepeat out of duas-data, webpack
 * could only tree-shake the 140 KB JSON while nothing else in that module was
 * eagerly evaluated. Adding one top-level computed export was enough to pin
 * the whole file into the browser bundle.
 */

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

/**
 * Parses the "repeat" field which may be a number, "1", "3", "100"
 * or an Arabic descriptor.
 */
export function parseRepeat(repeat: string): number {
  const n = parseInt(repeat, 10);
  if (!isNaN(n) && n > 0) return n;
  return 1;
}
