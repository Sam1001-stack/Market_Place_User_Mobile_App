export type User = {
  id: string;
  email: string;
  phone?: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  createdAt: string;
};

export type Address = {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
};

export type Vendor = {
  id: string;
  name: string;
  slug: string;
  logo: string;
  coverImage: string;
  rating: number;
  reviewCount: number;
  productCount: number;
  description: string;
  verified: boolean;
  location: string;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  icon: string;
  image: string;
  productCount: number;
  parentId?: string;
  children?: Category[];
};

export type ProductVariant = {
  id: string;
  name: string;
  options: {label: string; value: string}[];
  price: number;
  compareAtPrice?: number;
  stock: number;
  sku: string;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  images: string[];
  price: number;
  compareAtPrice?: number;
  currency: string;
  rating: number;
  reviewCount: number;
  soldCount: number;
  stock: number;
  brand: string;
  categoryId: string;
  subcategoryId?: string;
  vendorId: string;
  vendor?: Vendor;
  variants?: ProductVariant[];
  specifications?: {label: string; value: string}[];
  tags: string[];
  isFeatured?: boolean;
  isTrending?: boolean;
  createdAt: string;
};

export type Review = {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  title: string;
  body: string;
  images?: string[];
  verifiedPurchase: boolean;
  createdAt: string;
  helpfulCount: number;
};

export type CartItem = {
  id: string;
  productId: string;
  product: Product;
  variantId?: string;
  variantName?: string;
  quantity: number;
  price: number;
};

export type VendorCartGroup = {
  vendorId: string;
  vendor: Vendor;
  items: CartItem[];
  subtotal: number;
};

export type Coupon = {
  code: string;
  type: 'percent' | 'fixed';
  value: number;
  minOrder?: number;
  description: string;
};

export type ShippingMethod = {
  id: string;
  name: string;
  description: string;
  price: number;
  estimatedDays: string;
};

export type PaymentMethod = {
  id: string;
  type: 'card' | 'wallet' | 'paypal' | 'cod' | 'stripe';
  label: string;
  last4?: string;
  brand?: string;
  isDefault?: boolean;
};

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'completed'
  | 'cancelled'
  | 'returned';

export type OrderItem = {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  variantName?: string;
  quantity: number;
  price: number;
  vendorId: string;
  vendorName: string;
};

export type TrackingEvent = {
  id: string;
  status: string;
  description: string;
  location?: string;
  timestamp: string;
  completed: boolean;
};

export type Order = {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  tax: number;
  discount: number;
  total: number;
  currency: string;
  paymentMethod: string;
  shippingAddress: Address;
  shippingMethod: string;
  trackingNumber?: string;
  trackingEvents?: TrackingEvent[];
  createdAt: string;
  updatedAt: string;
};

export type WalletTransaction = {
  id: string;
  type: 'credit' | 'debit' | 'refund' | 'reward';
  amount: number;
  currency: string;
  description: string;
  createdAt: string;
  orderId?: string;
};

export type Wallet = {
  balance: number;
  currency: string;
  rewardPoints: number;
  transactions: WalletTransaction[];
};

export type AppNotification = {
  id: string;
  type: 'order' | 'promo' | 'account' | 'wallet';
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
  data?: Record<string, string>;
};

export type Banner = {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  cta: string;
  link?: string;
  backgroundColor: string;
};

export type SearchFilters = {
  categoryId?: string;
  subcategoryId?: string;
  minPrice?: number;
  maxPrice?: number;
  brand?: string;
  vendorId?: string;
  minRating?: number;
  inStock?: boolean;
  sortBy?: 'latest' | 'popular' | 'price_asc' | 'price_desc' | 'rating';
  query?: string;
};
