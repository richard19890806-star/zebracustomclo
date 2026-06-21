export type GarmentView = "front" | "back";
export type ModelGender = "male" | "female";
export type PrintAreaPosition = "left_chest" | "right_chest" | "upper_back";

export interface PrintArea {
  id: PrintAreaPosition;
  name: string;
  nameZh: string;
  view: GarmentView;
  bounds: {
    left: number;
    top: number;
    width: number;
    height: number;
  };
}

export interface DesignProduct {
  id: string;
  name: string;
  nameZh: string;
  description: string;
  descriptionZh: string;
  frontImage: string;
  backImage: string;
  modelImages: Record<ModelGender, Record<GarmentView, string>>;
  printAreas: PrintArea[];
}

const modelImages = (id: string): DesignProduct["modelImages"] => ({
  male: {
    front: `/images/design-models/${id}-male-front.jpg`,
    back: `/images/design-models/${id}-male-back.jpg`,
  },
  female: {
    front: `/images/design-models/${id}-female-front.jpg`,
    back: `/images/design-models/${id}-female-back.jpg`,
  },
});

const printAreas = (
  chest: PrintArea["bounds"] = { left: 55, top: 27, width: 15, height: 10 },
  back: PrintArea["bounds"] = { left: 27, top: 22, width: 46, height: 18 },
): PrintArea[] => {
  const rightChest = {
    ...chest,
    left: 100 - chest.left - chest.width,
  };

  return [
  {
    id: "left_chest",
    name: "Left Chest",
    nameZh: "左胸",
    view: "front",
    bounds: chest,
  },
  {
    id: "right_chest",
    name: "Right Chest",
    nameZh: "右胸",
    view: "front",
    bounds: rightChest,
  },
  {
    id: "upper_back",
    name: "Upper Back",
    nameZh: "后背上方",
    view: "back",
    bounds: back,
  },
  ];
};

export const DESIGN_PRODUCTS: DesignProduct[] = [
  {
    id: "business-polo",
    name: "Business Polo",
    nameZh: "正肩商务 Polo",
    description: "Structured shoulder and clean corporate silhouette",
    descriptionZh: "正肩版型，适合企业制服与商务团队",
    frontImage: "/images/design-products/business-polo-front.jpg",
    backImage: "/images/design-products/business-polo-back.jpg",
    modelImages: modelImages("business-polo"),
    printAreas: printAreas(),
  },
  {
    id: "relaxed-polo",
    name: "Relaxed Polo",
    nameZh: "休闲落肩 Polo",
    description: "Relaxed shoulder with a contemporary casual fit",
    descriptionZh: "休闲落肩版型，适合年轻团队与活动场景",
    frontImage: "/images/design-products/relaxed-polo-front.jpg",
    backImage: "/images/design-products/relaxed-polo-back.jpg",
    modelImages: modelImages("relaxed-polo"),
    printAreas: printAreas(
      { left: 55, top: 25, width: 16, height: 11 },
    ),
  },
  {
    id: "business-tshirt",
    name: "Business T-Shirt",
    nameZh: "正肩商务 T恤",
    description: "Neat shoulder line for polished everyday uniforms",
    descriptionZh: "利落正肩，适合日常工服与商务活动",
    frontImage: "/images/design-products/business-tshirt-front.jpg",
    backImage: "/images/design-products/business-tshirt-back.jpg",
    modelImages: modelImages("business-tshirt"),
    printAreas: printAreas(
      { left: 55, top: 26, width: 15, height: 10 },
    ),
  },
  {
    id: "relaxed-tshirt",
    name: "Relaxed T-Shirt",
    nameZh: "休闲落肩 T恤",
    description: "Oversized relaxed shoulder for modern teamwear",
    descriptionZh: "宽松落肩，适合潮流团队与品牌活动",
    frontImage: "/images/design-products/relaxed-tshirt-front.jpg",
    backImage: "/images/design-products/relaxed-tshirt-back.jpg",
    modelImages: modelImages("relaxed-tshirt"),
    printAreas: printAreas(
      { left: 55, top: 24, width: 17, height: 11 },
      { left: 27, top: 21, width: 46, height: 19 },
    ),
  },
  {
    id: "hoodie",
    name: "Hoodie",
    nameZh: "连帽卫衣",
    description: "Warm zip hoodie for teams and outdoor events",
    descriptionZh: "连帽拉链卫衣，适合团队与户外活动",
    frontImage: "/images/design-products/hoodie-front.jpg",
    backImage: "/images/design-products/hoodie-back.jpg",
    modelImages: modelImages("hoodie"),
    printAreas: printAreas(
      { left: 55, top: 31, width: 15, height: 10 },
      { left: 28, top: 29, width: 44, height: 18 },
    ),
  },
  {
    id: "jacket",
    name: "Work Jacket",
    nameZh: "夹克",
    description: "Clean workwear jacket with a structured collar",
    descriptionZh: "利落工装夹克，适合服务与工程团队",
    frontImage: "/images/design-products/jacket-front.png",
    backImage: "/images/design-products/jacket-back.png",
    modelImages: modelImages("jacket"),
    printAreas: printAreas(
      { left: 55, top: 28, width: 15, height: 10 },
      { left: 28, top: 23, width: 44, height: 18 },
    ),
  },
  {
    id: "varsity",
    name: "Varsity Jacket",
    nameZh: "棒球服",
    description: "Classic varsity style for clubs and branded teams",
    descriptionZh: "经典棒球服，适合社团与品牌团队",
    frontImage: "/images/design-products/varsity-front.jpg",
    backImage: "/images/design-products/varsity-back.jpg",
    modelImages: modelImages("varsity"),
    printAreas: printAreas(
      { left: 55, top: 30, width: 15, height: 10 },
      { left: 28, top: 24, width: 44, height: 18 },
    ),
  },
  {
    id: "shell-jacket",
    name: "Shell Jacket",
    nameZh: "冲锋衣",
    description: "Technical shell jacket for outdoor and field teams",
    descriptionZh: "专业户外冲锋衣，适合工程与户外团队",
    frontImage: "/images/design-products/shell-jacket-front.jpg",
    backImage: "/images/design-products/shell-jacket-back.jpg",
    modelImages: modelImages("shell-jacket"),
    printAreas: printAreas(
      { left: 55, top: 29, width: 14, height: 10 },
      { left: 29, top: 25, width: 42, height: 18 },
    ),
  },
];

export function getProductById(id: string): DesignProduct | undefined {
  return DESIGN_PRODUCTS.find((product) => product.id === id);
}

export const WHATSAPP_NUMBER = "8617720207293";
