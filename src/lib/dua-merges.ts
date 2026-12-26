/**
 * Dua category merges. Deliberately dependency-free: next.config.ts imports
 * this to build the redirects, and the Next config loader does not resolve the
 * "@/" path alias.
 */
/**
 * Dua categories that were folded into a thematically adjacent category on
 * 2026-12-26, mapped to the category that now carries them.
 *
 * Only categories that held a single dua AND drew zero impressions across the
 * 2026-09-25 → 2026-12-24 Search Console period are here. Single-dua pages
 * that earn impressions are deliberately NOT merged: people search these duas
 * by their exact name, so a one-dua page is a precise intent match, and the
 * best pages in the section (/duas/98, position 13.12) are single-dua pages.
 *
 * Each target was checked against the dua's own text, not just its title - for
 * example the Dajjal entry points explicitly at the pre-salam supplication, and
 * the anger entry is the same istiʿādhah as the shayṭān entry.
 *
 * Two of the merged ids (84 and 96) became parents instead of redirecting,
 * because their cluster had no surviving thematic home.
 */
export const MERGED_DUA_CATEGORIES: Readonly<Record<number, number>> = {
  5: 2, // taking off a garment -> putting on a garment
  7: 6, // leaving the privy -> entering the privy
  33: 32, // after the witr salam -> witr qunut
  38: 36, // against an enemy -> meeting an enemy or a ruler
  39: 36, // fearing a people -> meeting an enemy or a ruler
  42: 40, // waswasah in prayer -> waswasah in faith
  43: 35, // when a matter is hard -> distress
  44: 129, // after committing a sin -> seeking forgiveness and repentance
  48: 47, // seeking refuge for children -> congratulating a newborn
  50: 49, // the merit of visiting the sick -> supplication for the sick
  52: 51, // prompting the dying -> the one despairing of life
  58: 59, // placing the dead in the grave -> after the burial
  60: 59, // visiting graves -> after the burial
  62: 61, // thunder -> wind
  65: 64, // after rainfall -> when rain falls
  66: 63, // asking for the rain to stop -> asking for rain
  75: 74, // a fasting person who is insulted -> a fasting person at a meal
  78: 77, // a disbeliever who sneezes -> sneezing
  81: 80, // before intimacy -> the newly married
  82: 45, // anger (the same istiʿādhah) -> repelling shaytan
  85: 84, // expiation of a gathering -> what is said in a gathering
  86: 87, // replying to "may God forgive you" -> replying to a kindness
  88: 24, // protection from the Dajjal -> the pre-salam supplication
  95: 96, // riding -> travel
  100: 101, // the traveller for the resident -> the resident for the traveller
  103: 102, // the traveller at dawn -> dhikr while travelling
  105: 102, // returning from travel -> dhikr while travelling
  109: 108, // greeting a disbeliever -> spreading the greeting
  113: 114, // praising a Muslim -> being praised
  115: 116, // the talbiyah -> takbir at the Black Stone
  119: 118, // the day of Arafah -> standing at Safa and Marwah
  120: 118, // al-Mashʿar al-Haram -> standing at Safa and Marwah
  123: 122, // a pleasing matter -> wonder and glad tidings
  125: 122, // fearing the evil eye -> wonder and glad tidings
  128: 45, // repelling the devils' plots -> repelling shaytan
  132: 27, // keeping children in at nightfall -> morning and evening adhkar
};
