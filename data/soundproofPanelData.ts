import type { Dict } from '../i18n/en';

export interface Benefit {
  text: string;
  icon: string;
}

// Text lives in t.soundproof.benefits (i18n/en.ts and i18n/fr.ts); icons are listed in the same order.
const ICONS = ['Volume2', 'Waves', 'Palette', 'Sparkles', 'LayoutGrid', 'Wrench'];

export const getSoundproofPanelBenefits = (t: Dict): Benefit[] =>
  t.soundproof.benefits.map((text, i) => ({ text, icon: ICONS[i] ?? 'CheckCircle2' }));
