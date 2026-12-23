export type CategoryId =
  | 'all'
  | 'evening'
  | 'formal'
  | 'engagement'
  | 'party'
  | 'signature';

export type SortOption = 'newest' | 'popular' | 'price-asc' | 'price-desc';

export interface ColorOption {
  id: string;
  name: string;
  hex: string;
}

export interface AtelierVisual {
  editionNumber: string;
  fabricLabel: string;
  silhouetteNote: string;
  texture: 'silk' | 'lace' | 'pleat';
  primaryColor: string;
  secondaryColor: string;
  highlightColor: string;
  englishSubtitle: string;
}

export interface Product {
  id: string;
  code: string;
  name: string;
  englishName: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  description: string;
  fabric: string;
  careNote: string;
  sizes: string[];
  colors: ColorOption[];
  inStock: boolean;
  stockCount: number;
  isNew?: boolean;
  isSignature?: boolean;
  popularity: number;
  image?: string;
  imageAlt?: string;
  atelierVisual?: AtelierVisual;
}

export interface CollectionItem {
  id: Exclude<CategoryId, 'all'>;
  title: string;
  englishTitle: string;
  subtitle: string;
  count: number;
  image: string;
  imageAlt: string;
}

export interface CartItem {
  key: string;
  productId: string;
  size: string;
  color: ColorOption;
  quantity: number;
}

export interface Testimonial {
  id: string;
  author: string;
  city: string;
  occasion: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
