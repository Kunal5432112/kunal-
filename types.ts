export interface Product {
  id: string;
  name: string;
  category: 'men' | 'women' | 'kids' | 'clocks' | 'accessories';
  subcategory: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviewsCount: number;
  description: string;
  brand: string;
  features: string[];
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
  verified: boolean;
  avatarText?: string;
}

export interface ServiceType {
  id: string;
  name: string;
  basePrice: number;
  description: string;
  estimatedTime: string;
}

export interface ServiceInquiry {
  id: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  serviceId: string;
  watchModel?: string;
  additionalNotes?: string;
  date: string;
  status: 'pending' | 'confirmed' | 'completed';
}

export interface CustomWatchConfig {
  dialStyle: 'classic' | 'modern' | 'minimalist' | 'sports';
  dialColor: string;
  caseMaterial: 'silver' | 'gold' | 'matte-black' | 'rose-gold';
  strapMaterial: 'leather-brown' | 'leather-black' | 'steel-mesh' | 'sport-silicone' | 'gold-link';
  handColor: string;
}
