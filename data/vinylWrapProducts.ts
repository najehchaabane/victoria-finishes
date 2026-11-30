import type { Dict } from '../i18n/en';

// Text (name, tagline, description, features...) lives in t.vinyl in i18n/en.ts and i18n/fr.ts.

export interface VinylWrapSubProduct {
  id: string;
  name: string;
  tagline: string;
  subtitle: string;
  description: string[];
  features: string[];
  externalLink: string;
  folderName: string;
}

type VinylSubProductId = keyof Dict['vinyl']['subProducts'];

const VINYL_WRAP_SUBPRODUCT_BASE: { id: VinylSubProductId; externalLink: string; folderName: string }[] = [
  { id: 'basic', externalLink: '', folderName: 'basic' },
  { id: 'wood', externalLink: '', folderName: 'wood' },
  { id: 'natural', externalLink: '', folderName: 'natural' },
  { id: 'marble', externalLink: '', folderName: 'marble' },
];

export const getVinylWrapSubProducts = (t: Dict): VinylWrapSubProduct[] =>
  VINYL_WRAP_SUBPRODUCT_BASE.map((base) => ({ ...base, ...t.vinyl.subProducts[base.id] }));

export interface Benefit {
  text: string;
  icon: string;
}

// Icons in the same order as the text lists in the dictionary.
const withIcons = (texts: string[], icons: string[]): Benefit[] =>
  texts.map((text, i) => ({ text, icon: icons[i] ?? 'CheckCircle2' }));

export const getVinylWrapBenefits = (t: Dict) =>
  withIcons(t.vinyl.benefits, ['Wind', 'Clock', 'Leaf', 'Flame', 'Sparkles', 'ShieldCheck', 'Palette']);

export const getVinylWrapApplications = (t: Dict) =>
  withIcons(t.vinyl.applications, ['ChefHat', 'LayoutGrid', 'DoorOpen', 'Briefcase', 'Bath', 'Store']);

export const getVinylWrapSurfaces = (t: Dict) =>
  withIcons(t.vinyl.surfaces, ['TreeDeciduous', 'PaintBucket', 'Box', 'GlassWater', 'Layers', 'Package', 'Film']);
