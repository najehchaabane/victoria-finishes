import type { Dict } from '../i18n/en';

// Text (name, tagline, description, features...) lives in t.wallPanel in i18n/en.ts and i18n/fr.ts.

export interface WallPanelSubProduct {
  id: string;
  name: string;
  tagline: string;
  subtitle: string;
  description: string[];
  features: string[];
  externalLink: string;
  folderName: string;
}

type WallPanelSubProductId = keyof Dict['wallPanel']['subProducts'];

const WALL_PANEL_SUBPRODUCT_BASE: { id: WallPanelSubProductId; externalLink: string; folderName: string }[] = [
  { id: 'ps-3d-wall-panels', externalLink: '', folderName: 'PS-wall-panel' },
  { id: 'wpc-3d-wall-panels', externalLink: '', folderName: 'wpc-3d' },
  { id: 'ps-baseboards', externalLink: '', folderName: 'baseboard' },
  { id: 'wall-moulding', externalLink: '', folderName: 'wall moulding' },
];

export const getWallPanelSubProducts = (t: Dict): WallPanelSubProduct[] =>
  WALL_PANEL_SUBPRODUCT_BASE.map((base) => ({ ...base, ...t.wallPanel.subProducts[base.id] }));

export interface Benefit {
  text: string;
  icon: string;
}

const ICONS = ['Droplets', 'Leaf', 'ShieldCheck', 'Zap', 'BugOff', 'Layers'];

export const getWallPanelBenefits = (t: Dict): Benefit[] =>
  t.wallPanel.benefits.map((text, i) => ({ text, icon: ICONS[i] ?? 'CheckCircle2' }));
