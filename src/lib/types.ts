// ================================================
// ZebraCustomClo - Type Definitions
// ================================================

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  basePrice: number; // in cents
  category: ProductCategory;
  images: string[];
  variants: ProductVariant[];
  printAreas: PrintArea[];
  mockupTemplate: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export type ProductCategory =
  | "t-shirts"
  | "hoodies"
  | "sweatshirts"
  | "tank-tops"
  | "long-sleeve"
  | "accessories";

export interface ProductVariant {
  id: string;
  name: string; // e.g., "Navy Blue"
  color: string; // hex color
  colorName: string;
  sizes: VariantSize[];
  inStock: boolean;
}

export interface VariantSize {
  name: string; // e.g., "M", "L", "XL"
  priceModifier: number; // additional cents
  inStock: boolean;
}

export interface PrintArea {
  id: string;
  name: string; // e.g., "Front", "Back", "Left Chest"
  width: number; // mm
  height: number; // mm
  position: { x: number; y: number }; // percentage position
  maxWidth: number; // percentage of product width
  allowedTypes: ("image" | "text")[];
}

// ================================================
// Design
// ================================================

export interface Design {
  id: string;
  userId?: string;
  productId: string;
  printAreaId: string;
  elements: DesignElement[];
  createdAt: string;
  updatedAt: string;
}

export interface DesignElement {
  id: string;
  type: "image" | "text";
  // Image specific
  src?: string;
  originalWidth?: number;
  originalHeight?: number;
  // Text specific
  text?: string;
  fontFamily?: string;
  fontSize?: number;
  fontWeight?: number;
  // Common
  color: string;
  x: number;
  y: number;
  scaleX: number;
  scaleY: number;
  rotation: number;
  opacity: number;
}

// ================================================
// Cart
// ================================================

export interface CartItem {
  id: string; // unique cart item id
  productId: string;
  variantId: string;
  size: string;
  quantity: number;
  design: {
    printAreaId: string;
    designJson?: string;
    previewUrl?: string;
    elements?: DesignElement[];
    mockupUrl?: string;
  };
  unitPrice: number; // cents (product + design)
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  total: number;
}

// ================================================
// Orders
// ================================================

export interface Order {
  id: string;
  orderNumber: string;
  userId?: string;
  email: string;
  status: OrderStatus;
  items: OrderItem[];
  shippingAddress: ShippingAddress;
  subtotal: number;
  shippingCost: number;
  tax: number;
  total: number;
  stripePaymentIntentId?: string;
  paymentStatus: PaymentStatus;
  createdAt: string;
  updatedAt: string;
}

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "production"
  | "shipped"
  | "delivered"
  | "cancelled";

export type PaymentStatus = "pending" | "paid" | "failed" | "refunded";

export interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  variantName: string;
  size: string;
  quantity: number;
  unitPrice: number;
  mockupUrl: string;
  designData: DesignElement[];
}

export interface ShippingAddress {
  firstName: string;
  lastName: string;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone?: string;
}

// ================================================
// User
// ================================================

export interface User {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  createdAt: string;
}

// ================================================
// API Response Types
// ================================================

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
