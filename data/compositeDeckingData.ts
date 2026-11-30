import type { Dict } from '../i18n/en';

export interface Benefit {
  text: string;
  icon: string;
}

// Text lives in t.decking.benefits (i18n/en.ts and i18n/fr.ts); icons are listed in the same order.
const ICONS = ['TreeDeciduous', 'CloudRain', 'ShieldCheck', 'Leaf', 'Wrench', 'Shield'];

export const getCompositeDeckingBenefits = (t: Dict): Benefit[] =>
  t.decking.benefits.map((text, i) => ({ text, icon: ICONS[i] ?? 'CheckCircle2' }));
