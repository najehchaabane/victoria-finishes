import type { Dict } from '../i18n/en';

export interface Benefit {
  text: string;
  icon: string;
}

// Text lives in t.waterproof.benefits (i18n/en.ts and i18n/fr.ts); icons are listed in the same order.
const ICONS = ['Sparkles', 'Droplets', 'Zap', 'Layers', 'Feather', 'Shield'];

export const getWaterproofPanelBenefits = (t: Dict): Benefit[] =>
  t.waterproof.benefits.map((text, i) => ({ text, icon: ICONS[i] ?? 'CheckCircle2' }));
