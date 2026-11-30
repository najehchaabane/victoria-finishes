import type { Dict } from '../i18n/en';

export interface Benefit {
  text: string;
  icon: string;
}

// Text lives in t.siding.benefits (i18n/en.ts and i18n/fr.ts); icons are listed in the same order.
const ICONS = ['CloudRain', 'Clock', 'Leaf', 'Waves', 'Wrench'];

export const getCompositeSidingBenefits = (t: Dict): Benefit[] =>
  t.siding.benefits.map((text, i) => ({ text, icon: ICONS[i] ?? 'CheckCircle2' }));
