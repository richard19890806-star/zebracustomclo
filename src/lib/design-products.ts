// ================================================
// Design Page - Product Configuration
// Focus: Polo Shirts & T-Shirts only
// ================================================

export interface DesignProduct {
  id: string;
  name: string;
  type: "polo" | "tshirt";
  description: string;
  colors: {
    id: string;
    name: string;
    hex: string;
    image: string; // Front view image path
  }[];
  printAreas: {
    id: string;
    name: string;
    position: "left" | "center" | "back";
    // Bounding box for logo placement (percentage of image)
    bounds: {
      left: number;
      top: number;
      width: number;
      height: number;
    };
  }[];
}

// Product templates - using placeholder images for now
// Will be replaced with real product photos when available
export const DESIGN_PRODUCTS: DesignProduct[] = [
  {
    id: "polo",
    name: "Polo Shirt",
    type: "polo",
    description: "Premium pique fabric, perfect for corporate uniforms",
    colors: [
      { id: "white", name: "White", hex: "#FFFFFF", image: "/images/mockups/polo-white.jpg" },
      { id: "black", name: "Black", hex: "#1A1A1A", image: "/images/mockups/polo-black.jpg" },
      { id: "navy", name: "Navy", hex: "#1A237E", image: "/images/mockups/polo-navy.jpg" },
      { id: "gray", name: "Gray", hex: "#616161", image: "/images/mockups/polo-black.jpg" },
    ],
    printAreas: [
      { id: "left_chest", name: "Left Chest", position: "left", bounds: { left: 15, top: 25, width: 25, height: 25 } },
      { id: "center", name: "Center", position: "center", bounds: { left: 30, top: 30, width: 40, height: 35 } },
      { id: "back", name: "Back", position: "back", bounds: { left: 20, top: 20, width: 60, height: 50 } },
    ],
  },
  {
    id: "tshirt",
    name: "T-Shirt",
    type: "tshirt",
    description: "Soft cotton blend, ideal for events and casual wear",
    colors: [
      { id: "white", name: "White", hex: "#FFFFFF", image: "/images/mockups/tshirt-white.jpg" },
      { id: "black", name: "Black", hex: "#1A1A1A", image: "/images/mockups/tshirt-grey.jpg" },
      { id: "navy", name: "Navy", hex: "#1A237E", image: "/images/mockups/tshirt-navy.jpg" },
      { id: "gray", name: "Gray", hex: "#616161", image: "/images/mockups/tshirt-grey.jpg" },
    ],
    printAreas: [
      { id: "left_chest", name: "Left Chest", position: "left", bounds: { left: 15, top: 28, width: 20, height: 20 } },
      { id: "center", name: "Center", position: "center", bounds: { left: 25, top: 30, width: 50, height: 40 } },
      { id: "back", name: "Back", position: "back", bounds: { left: 20, top: 20, width: 60, height: 50 } },
    ],
  },
];

export function getProductById(id: string): DesignProduct | undefined {
  return DESIGN_PRODUCTS.find((p) => p.id === id);
}

export const WHATSAPP_NUMBER = "8617720207293";
export const WHATSAPP_MESSAGE = `Hi, I want to customize apparel with my logo. Can you help?`;
