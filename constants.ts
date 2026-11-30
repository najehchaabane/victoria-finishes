import { Product, GalleryItem, NavItem } from './types';
import { getAssetPath } from './utils/paths';
import type { Dict } from './i18n/en';

// Labels: t.nav[key] / t.nav.productLinks[key] in i18n/en.ts and i18n/fr.ts.
export const NAV_ITEMS: NavItem[] = [
  { key: 'home', href: '/' },
  { key: 'about', href: '#about' },
  {
    key: 'products',
    dropdown: [
      { key: 'vinylWrap', href: '/products/vinyl-wrap', enabled: true },
      { key: 'wallpaper3d', href: '#', enabled: false },
      { key: 'wallPanel', href: '/products/modern-wall-panel', enabled: true },
      { key: 'waterproof', href: '/products/waterproof-panel', enabled: true },
      { key: 'soundproof', href: '/products/soundproof-panel', enabled: true },
      { key: 'decking', href: '/products/composite-decking', enabled: true },
      { key: 'siding', href: '/products/composite-siding', enabled: true },
    ]
  },
  { key: 'showroom', href: '#showroom' },
  { key: 'gallery', href: '#gallery' },
  { key: 'contact', href: '#contact' },
];

type ProductId = keyof Dict['products']['items'];

// Shared product data. Title, subtitle, description, collections and features
// come from t.products.items[id] in the dictionaries.
//
// Italian Decorative Paint (p1) - hidden for now. To restore: add a p1 entry here
// (image: '/assets/showroom-001.jpg', technicalIcons: ['Droplets', 'ShieldCheck', 'Layers', 'Leaf']),
// add p1 text to products.items in i18n/en.ts AND i18n/fr.ts (EN: 'Italian Decorative Paint',
// 'Artistic Finishes', collections Klondike Light, Sabulador, Steavel, Valsatin, Rococo Stucco
// Veneziano, Meteore 8, Meteore 10 Cemento; features Washable, Durable, Unique Texture,
// Eco-friendly Base), then restore the route in App.tsx, a menu item above (+ its label in
// nav.productLinks) and 'p1' in components/ProductModal.tsx.
const PRODUCT_BASE: { id: ProductId; image: string; technicalIcons?: string[] }[] = [
  {
    id: 'p2',
    image: getAssetPath('/assets/showroom-002.jpg'),
    technicalIcons: ['Wind', 'Flame', 'Clock', 'ShieldCheck', 'Leaf']
  },
  {
    id: 'p3', // 3D Wallpaper - coming soon
    image: getAssetPath('/assets/showroom-003.jpg'),
  },
  {
    id: 'p4',
    image: getAssetPath('/assets/Wall-Panel/PS-wall-panel/WallPanel-PS-1.jpg'),
    technicalIcons: ['Droplets', 'Leaf', 'ShieldCheck', 'Zap', 'BugOff', 'Layers']
  },
  {
    id: 'p5',
    image: getAssetPath('/assets/Waterproof-Wall-Panel/Waterproof-Wall-Panel-2.png'),
    technicalIcons: ['Droplets', 'Sparkles', 'Zap', 'Feather']
  },
  {
    id: 'p6',
    image: getAssetPath('/assets/Soundproof-Wall-Panel/Soundproof-Wall-Panel-1.jpg'),
    technicalIcons: ['Volume2', 'Waves', 'Palette', 'Wrench']
  },
  {
    id: 'p7',
    image: getAssetPath('/assets/Composite-Decking/Composite-Decking-1.jpg'),
    technicalIcons: ['TreeDeciduous', 'CloudRain', 'ShieldCheck', 'Wrench']
  },
  {
    id: 'p8',
    image: getAssetPath('/assets/Composite-Siding/Composite-Siding-1.png'),
    technicalIcons: ['CloudRain', 'Wrench', 'Waves', 'Leaf']
  }
];

export const getProducts = (t: Dict): Product[] =>
  PRODUCT_BASE.map((base) => {
    const text = t.products.items[base.id];
    return {
      ...base,
      title: text.title,
      subtitle: text.subtitle,
      description: text.description,
      features: text.features,
      subProducts: text.subProducts.length > 0 ? text.subProducts : undefined,
    };
  });

type GalleryId = keyof Dict['gallery']['items'];

// Titles come from t.gallery.items[id].
const GALLERY_BASE: { id: GalleryId; category: GalleryItem['category']; image: string }[] = [
  { id: 'g1', category: 'Residential', image: getAssetPath('/assets/gallery-001.jpg') },
  { id: 'g2', category: 'Commercial', image: getAssetPath('/assets/gallery-002.jpg') },
  { id: 'g3', category: 'Residential', image: getAssetPath('/assets/gallery-003.jpg') },
  { id: 'g4', category: 'BeforeAfter', image: getAssetPath('/assets/gallery-004.jpg') },
  { id: 'g5', category: 'Commercial', image: getAssetPath('/assets/gallery-005.jpg') },
  { id: 'g6', category: 'Residential', image: getAssetPath('/assets/gallery-006.jpg') },
];

export const getGalleryItems = (t: Dict): GalleryItem[] =>
  GALLERY_BASE.map((item) => ({ ...item, title: t.gallery.items[item.id] }));
