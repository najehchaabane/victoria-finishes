import React from 'react';

export interface ProductFeature {
  icon: React.ReactNode;
  label: string;
}

export interface Product {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  features: string[]; // List of specific advantages (e.g., "Air-channeled adhesive")
  subProducts?: string[]; // Specific product lines (e.g., "Klondike Light")
  technicalIcons?: string[]; // Names of icons to render
}

export interface GalleryItem {
  id: string;
  category: 'Residential' | 'Commercial' | 'BeforeAfter';
  image: string;
  title: string;
}

// Menu labels come from the dictionary: t.nav[key] and t.nav.productLinks[key].
export interface NavItem {
  key: 'home' | 'about' | 'products' | 'showroom' | 'gallery' | 'contact';
  href?: string;  // Optional for items with dropdowns
  dropdown?: NavDropdownItem[];  // Optional dropdown items
}

export interface NavDropdownItem {
  key: 'vinylWrap' | 'wallpaper3d' | 'wallPanel' | 'waterproof' | 'soundproof' | 'decking' | 'siding';
  href: string;
  enabled: boolean;  // To disable/enable menu items
}
