import { Category } from '../types';

export interface CollectionData {
  title: string;
  subtitle: string;
  description: string;
  heroImage: string;
}

export const COLLECTIONS: Record<Exclude<Category, 'all'>, CollectionData> = {
  hoodies: {
    title: 'Archive Hoodies',
    subtitle: 'Heavyweight Silhouettes',
    description: 'An exploration of 450gsm+ textures and architectural fits. Our hoodie archive spans from 90s oversized Japanese cuts to modern minimal draping.',
    heroImage: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=1600'
  },
  jeans: {
    title: 'Selvedge Denim',
    subtitle: 'Woven History',
    description: 'Curated denim from Okayama and vintage Levi\'s archives. Every pair is selected for its unique fading pattern and structural integrity.',
    heroImage: 'https://images.unsplash.com/photo-1582552938357-103ae766ee65?auto=format&fit=crop&q=80&w=1600'
  },
  shirts: {
    title: 'Textured Shifting',
    subtitle: 'Button-down Artifacts',
    description: 'From rigid oxfords to silk-blend archival shirts. Focus on collar proportions and vintage wash techniques.',
    heroImage: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=1600'
  },
  pants: {
    title: 'Essential Form',
    subtitle: 'Structural Trousers',
    description: 'Cargoes, chinos, and workwear trousers. The foundation of the Room Eleven 25 silhouette.',
    heroImage: 'https://images.unsplash.com/photo-1624372333444-2445349e049c?auto=format&fit=crop&q=80&w=1600'
  }
};
