export type ThemeId = 'midnight' | 'stone' | 'sage';

export type ProductCategory = 'All' | 'Women' | 'Men' | 'Footwear' | 'Accessories';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export interface ColorVariant {
  name: string;
  hex: string;
}

export interface ProductSpec {
  composition: string;
  weight: string;
  fit: string;
  care: string;
}

export interface Product {
  id: string;
  sku: string;
  brand: string;
  name: string;
  category: Exclude<ProductCategory, 'All'>;
  subCategory: string;
  price: number;
  mrp: number;
  rating: number;
  reviewCount: number;
  editorialNote?: string;
  description: string;
  image: string;
  imageAlt: string;
  colors: ColorVariant[];
  sizes: string[];
  stockBySize: Record<string, number>;
  specs: ProductSpec;
  sizeChartType: 'apparel' | 'footwear' | 'onesize';
}

export interface BagItem {
  key: string;
  productId: string;
  size: string;
  colorName: string;
  colorHex: string;
  quantity: number;
}

export interface OrderReceipt {
  orderId: string;
  placedAt: string;
  customerName: string;
  phone: string;
  address: string;
  pincode: string;
  paymentMethod: 'UPI' | 'Card' | 'COD';
  items: Array<{
    name: string;
    brand: string;
    size: string;
    colorName: string;
    quantity: number;
    unitPrice: number;
  }>;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  estimatedDelivery: string;
}
