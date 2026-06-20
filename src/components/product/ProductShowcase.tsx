"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, Eye } from "lucide-react";

interface ProductVariant {
  id: string;
  name: string;
  color: string;
  colorName: string;
}

interface ProductImageTyped {
  src: string;
  type: "product" | "model" | "detail";
}

// Type for product images - can be either string[] (raw) or ProductImageTyped[] (typed)
type ProductImages = string[] | ProductImageTyped[];

interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  basePrice: number;
  category: string;
  images: ProductImages;
  variants: ProductVariant[];
  tags: string[];
}

// Transform string images to typed images
function transformProductImages(product: Product): Product {
  const images: ProductImageTyped[] = product.images.map((img, idx) => {
    if (typeof img === "string") {
      return {
        src: img,
        type: idx === 0 ? "product" as const : (idx < 3 ? "model" as const : "detail" as const),
      };
    }
    return img;
  });
  return { ...product, images };
}

// Get display image from product (handles both string[] and ProductImageTyped[])
function getDisplayImage(product: Product): string | undefined {
  const images = product.images;
  if (!images || images.length === 0) return undefined;
  
  // Already typed images
  if (typeof images[0] === "object" && "src" in images[0]) {
    const typedImages = images as ProductImageTyped[];
    return typedImages.find(img => img.type === "model")?.src 
      || typedImages.find(img => img.type === "product")?.src
      || typedImages[0].src;
  }
  
  // String images
  return images[0] as string;
}

interface ProductShowcaseProps {
  product: Product;
  variant?: ProductVariant;
  layout?: "grid" | "list" | "featured";
}

export function ProductCard({ product, variant, layout = "grid" }: ProductShowcaseProps) {
  const displayVariant = variant || product.variants[0];
  const basePrice = (product.basePrice / 100).toFixed(2);
  
  // Get first model image if available, otherwise first product image
  const displayImage = getDisplayImage(product);

  const hasTags = product.tags && product.tags.length > 0;
  const isBestseller = product.tags?.includes("bestseller");

  if (layout === "featured") {
    return (
      <Link href={`/shop/${product.slug}`} className="group block">
        <div className="relative aspect-[3/4] bg-zebra-gray-50 rounded-3xl overflow-hidden mb-4 border border-zebra-gray-100">
          {displayImage && (
            <Image
              src={displayImage}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          )}
          
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-zebra-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          
          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {isBestseller && (
              <span className="bg-zebra-yellow text-zebra-black text-xs font-bold px-3 py-1.5 rounded-full">
                Bestseller
              </span>
            )}
          </div>

          {/* Quick view on hover */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="flex gap-2">
              <button 
                onClick={(e) => { e.preventDefault(); }}
                className="w-12 h-12 rounded-full bg-white hover:bg-zebra-gray-50 shadow-lg flex items-center justify-center transition-colors"
              >
                <Eye className="w-5 h-5" />
              </button>
              <button 
                onClick={(e) => { e.preventDefault(); }}
                className="w-12 h-12 rounded-full bg-white hover:bg-zebra-gray-50 shadow-lg flex items-center justify-center transition-colors"
              >
                <Heart className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Color swatches at bottom */}
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
            <div className="flex gap-1.5">
              {product.variants.slice(0, 5).map((v) => (
                <div
                  key={v.id}
                  className="w-5 h-5 rounded-full border-2 border-white shadow-md"
                  style={{ background: v.color }}
                  title={v.colorName}
                />
              ))}
              {product.variants.length > 5 && (
                <span className="text-xs text-white bg-zebra-black/50 px-1.5 rounded-full">
                  +{product.variants.length - 5}
                </span>
              )}
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-lg mb-1 group-hover:text-zebra-yellow transition-colors">
            {product.name}
          </h3>
          <div className="flex items-baseline gap-2">
            <span className="font-bold text-xl">${basePrice}</span>
            <span className="text-sm text-zebra-gray-400">starting</span>
          </div>
        </div>
      </Link>
    );
  }

  if (layout === "list") {
    return (
      <Link href={`/shop/${product.slug}`} className="group block">
        <div className="flex gap-6 p-4 bg-white rounded-2xl border border-zebra-gray-100 hover:border-zebra-gray-200 hover:shadow-lg transition-all">
          <div className="relative w-48 h-48 flex-shrink-0 bg-zebra-gray-50 rounded-xl overflow-hidden">
            {displayImage && (
              <Image
                src={displayImage}
                alt={product.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                sizes="200px"
              />
            )}
          </div>
          
          <div className="flex-1 flex flex-col justify-between py-2">
            <div>
              <h3 className="font-semibold text-lg mb-2 group-hover:text-zebra-yellow transition-colors">
                {product.name}
              </h3>
              <p className="text-sm text-zebra-gray-500 line-clamp-2 mb-3">
                {product.description}
              </p>
              <div className="flex gap-1.5">
                {product.variants.slice(0, 6).map((v) => (
                  <div
                    key={v.id}
                    className="w-5 h-5 rounded-full border border-zebra-gray-200"
                    style={{ background: v.color }}
                    title={v.colorName}
                  />
                ))}
                {product.variants.length > 6 && (
                  <span className="text-xs text-zebra-gray-400 self-center">
                    +{product.variants.length - 6} colors
                  </span>
                )}
              </div>
            </div>
            
            <div className="flex items-baseline gap-2">
              <span className="font-bold text-lg">${basePrice}</span>
              {isBestseller && (
                <span className="text-xs bg-zebra-yellow text-zebra-black px-2 py-0.5 rounded-full font-medium">
                  Bestseller
                </span>
              )}
            </div>
          </div>
        </div>
      </Link>
    );
  }

  // Default grid layout
  return (
    <Link href={`/shop/${product.slug}`} className="group block">
      <div className="relative aspect-[4/5] bg-zebra-gray-50 rounded-2xl overflow-hidden mb-4 border border-zebra-gray-100">
        {displayImage && (
          <Image
            src={displayImage}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 50vw, 33vw"
          />
        )}

        {/* Badges */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          {isBestseller && (
            <span className="bg-zebra-yellow text-zebra-black text-xs font-bold px-2 py-1 rounded-full">
              Bestseller
            </span>
          )}
        </div>

        {/* Color swatches */}
        <div className="absolute bottom-3 left-3">
          <div className="flex gap-1 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1.5">
            {product.variants.slice(0, 4).map((v) => (
              <div
                key={v.id}
                className="w-4 h-4 rounded-full border border-zebra-gray-200"
                style={{ background: v.color }}
                title={v.colorName}
              />
            ))}
            {product.variants.length > 4 && (
              <span className="text-xs text-zebra-gray-500 self-center">
                +{product.variants.length - 4}
              </span>
            )}
          </div>
        </div>
      </div>

      <h3 className="font-semibold mb-1 group-hover:text-zebra-yellow transition-colors">
        {product.name}
      </h3>
      <div className="flex items-baseline gap-1">
        <span className="font-bold text-lg">${basePrice}</span>
        <span className="text-sm text-zebra-gray-400">starting</span>
      </div>
    </Link>
  );
}

interface ProductGridProps {
  products: Product[];
  layout?: "grid" | "list";
}

export function ProductGrid({ products, layout = "grid" }: ProductGridProps) {
  return (
    <div className={layout === "list" ? "space-y-4" : "grid grid-cols-2 lg:grid-cols-3 gap-6"}>
      {products.map((product) => (
        <ProductCard key={product.id} product={transformProductImages(product)} layout={layout} />
      ))}
    </div>
  );
}