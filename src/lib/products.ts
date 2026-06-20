import type { Product } from "./types";

// ================================================
// ZebraCustomClo - Product Catalog
// MVP Products - Initial Set
// ================================================

export const PRODUCTS: Product[] = [
  {
    id: "prod_001",
    name: "Classic Unisex T-Shirt",
    slug: "classic-unisex-t-shirt",
    description:
      "Premium cotton t-shirt perfect for custom printing. Soft, durable, and comfortable for everyday wear.",
    basePrice: 1999, // $19.99
    category: "t-shirts",
    images: [
      "/products/tshirt-front-white.png",
      "/products/tshirt-back-white.png",
    ],
    variants: [
      {
        id: "var_001_white",
        name: "White",
        color: "#FFFFFF",
        colorName: "White",
        sizes: [
          { name: "XS", priceModifier: 0, inStock: true },
          { name: "S", priceModifier: 0, inStock: true },
          { name: "M", priceModifier: 0, inStock: true },
          { name: "L", priceModifier: 0, inStock: true },
          { name: "XL", priceModifier: 0, inStock: true },
          { name: "2XL", priceModifier: 150, inStock: true },
          { name: "3XL", priceModifier: 150, inStock: false },
        ],
        inStock: true,
      },
      {
        id: "var_001_black",
        name: "Black",
        color: "#0D0D0D",
        colorName: "Black",
        sizes: [
          { name: "XS", priceModifier: 0, inStock: true },
          { name: "S", priceModifier: 0, inStock: true },
          { name: "M", priceModifier: 0, inStock: true },
          { name: "L", priceModifier: 0, inStock: true },
          { name: "XL", priceModifier: 0, inStock: true },
          { name: "2XL", priceModifier: 150, inStock: true },
          { name: "3XL", priceModifier: 150, inStock: true },
        ],
        inStock: true,
      },
      {
        id: "var_001_navy",
        name: "Navy",
        color: "#1A237E",
        colorName: "Navy Blue",
        sizes: [
          { name: "S", priceModifier: 0, inStock: true },
          { name: "M", priceModifier: 0, inStock: true },
          { name: "L", priceModifier: 0, inStock: true },
          { name: "XL", priceModifier: 0, inStock: true },
          { name: "2XL", priceModifier: 150, inStock: true },
        ],
        inStock: true,
      },
    ],
    printAreas: [
      {
        id: "print_front",
        name: "Front",
        width: 300,
        height: 400,
        position: { x: 50, y: 40 },
        maxWidth: 40,
        allowedTypes: ["image", "text"],
      },
      {
        id: "print_back",
        name: "Back",
        width: 300,
        height: 400,
        position: { x: 50, y: 40 },
        maxWidth: 40,
        allowedTypes: ["image", "text"],
      },
      {
        id: "print_chest",
        name: "Left Chest",
        width: 100,
        height: 100,
        position: { x: 20, y: 30 },
        maxWidth: 15,
        allowedTypes: ["image", "text"],
      },
    ],
    mockupTemplate: "/mockups/tshirt-{color}-{printArea}.png",
    tags: ["bestseller", "unisex", "essentials"],
    createdAt: "2026-01-01T00:00:00Z",
    updatedAt: "2026-05-03T00:00:00Z",
  },
  {
    id: "prod_002",
    name: "Premium Hoodie",
    slug: "premium-hoodie",
    description:
      "Heavyweight premium hoodie with cozy fleece lining. Features a spacious front pocket and adjustable drawstring hood.",
    basePrice: 4999, // $49.99
    category: "hoodies",
    images: [
      "/products/hoodie-front-black.png",
      "/products/hoodie-back-black.png",
    ],
    variants: [
      {
        id: "var_002_black",
        name: "Black",
        color: "#0D0D0D",
        colorName: "Black",
        sizes: [
          { name: "S", priceModifier: 0, inStock: true },
          { name: "M", priceModifier: 0, inStock: true },
          { name: "L", priceModifier: 0, inStock: true },
          { name: "XL", priceModifier: 0, inStock: true },
          { name: "2XL", priceModifier: 200, inStock: true },
          { name: "3XL", priceModifier: 200, inStock: false },
        ],
        inStock: true,
      },
      {
        id: "var_002_gray",
        name: "Heather Gray",
        color: "#9E9E9E",
        colorName: "Heather Gray",
        sizes: [
          { name: "S", priceModifier: 0, inStock: true },
          { name: "M", priceModifier: 0, inStock: true },
          { name: "L", priceModifier: 0, inStock: true },
          { name: "XL", priceModifier: 0, inStock: true },
          { name: "2XL", priceModifier: 200, inStock: true },
        ],
        inStock: true,
      },
      {
        id: "var_002_navy",
        name: "Navy",
        color: "#1A237E",
        colorName: "Navy Blue",
        sizes: [
          { name: "S", priceModifier: 0, inStock: true },
          { name: "M", priceModifier: 0, inStock: true },
          { name: "L", priceModifier: 0, inStock: true },
          { name: "XL", priceModifier: 0, inStock: true },
        ],
        inStock: true,
      },
    ],
    printAreas: [
      {
        id: "print_front",
        name: "Front",
        width: 320,
        height: 420,
        position: { x: 50, y: 38 },
        maxWidth: 42,
        allowedTypes: ["image", "text"],
      },
      {
        id: "print_back",
        name: "Back",
        width: 320,
        height: 420,
        position: { x: 50, y: 38 },
        maxWidth: 42,
        allowedTypes: ["image", "text"],
      },
      {
        id: "print_chest",
        name: "Left Chest",
        width: 100,
        height: 100,
        position: { x: 20, y: 28 },
        maxWidth: 14,
        allowedTypes: ["image", "text"],
      },
    ],
    mockupTemplate: "/mockups/hoodie-{color}-{printArea}.png",
    tags: ["premium", "winter", "bestseller"],
    createdAt: "2026-01-01T00:00:00Z",
    updatedAt: "2026-05-03T00:00:00Z",
  },
  {
    id: "prod_003",
    name: "Classic Sweatshirt",
    slug: "classic-sweatshirt",
    description:
      "Soft cotton blend sweatshirt, perfect for layering. Ribbed cuffs and hem for a clean finish.",
    basePrice: 3499, // $34.99
    category: "sweatshirts",
    images: [
      "/products/sweatshirt-front.png",
      "/products/sweatshirt-back.png",
    ],
    variants: [
      {
        id: "var_003_white",
        name: "White",
        color: "#FFFFFF",
        colorName: "White",
        sizes: [
          { name: "S", priceModifier: 0, inStock: true },
          { name: "M", priceModifier: 0, inStock: true },
          { name: "L", priceModifier: 0, inStock: true },
          { name: "XL", priceModifier: 0, inStock: true },
          { name: "2XL", priceModifier: 150, inStock: true },
        ],
        inStock: true,
      },
      {
        id: "var_003_black",
        name: "Black",
        color: "#0D0D0D",
        colorName: "Black",
        sizes: [
          { name: "S", priceModifier: 0, inStock: true },
          { name: "M", priceModifier: 0, inStock: true },
          { name: "L", priceModifier: 0, inStock: true },
          { name: "XL", priceModifier: 0, inStock: true },
          { name: "2XL", priceModifier: 150, inStock: true },
        ],
        inStock: true,
      },
    ],
    printAreas: [
      {
        id: "print_front",
        name: "Front",
        width: 300,
        height: 380,
        position: { x: 50, y: 40 },
        maxWidth: 40,
        allowedTypes: ["image", "text"],
      },
      {
        id: "print_back",
        name: "Back",
        width: 300,
        height: 380,
        position: { x: 50, y: 40 },
        maxWidth: 40,
        allowedTypes: ["image", "text"],
      },
    ],
    mockupTemplate: "/mockups/sweatshirt-{color}-{printArea}.png",
    tags: ["essentials", "comfort"],
    createdAt: "2026-01-01T00:00:00Z",
    updatedAt: "2026-05-03T00:00:00Z",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getProductsByCategory(category: string): Product[] {
  return PRODUCTS.filter((p) => p.category === category);
}

export const CATEGORIES = [
  { id: "t-shirts", name: "T-Shirts", icon: "shirt" },
  { id: "hoodies", name: "Hoodies", icon: "cloud-sun" },
  { id: "sweatshirts", name: "Sweatshirts", icon: "jacket" },
  { id: "tank-tops", name: "Tank Tops", icon: "trophy" },
  { id: "long-sleeve", name: "Long Sleeve", icon: "shirt" },
  { id: "accessories", name: "Accessories", icon: "bag" },
] as const;
