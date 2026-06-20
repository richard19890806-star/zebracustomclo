"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, Share2, Truck, RotateCcw, Shield, Check } from "lucide-react";
import { ProductGallery } from "@/components/product/ProductGallery";
import { OutfitVibe, ProductStyleTags } from "@/components/product/OutfitVibe";
import { Button } from "@/components/ui/button";

interface ProductVariant {
  id: string;
  name: string;
  color: string;
  colorName: string;
  sizes: { name: string; priceModifier: number; inStock: boolean }[];
}

interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  basePrice: number;
  category: string;
  images: string[];
  variants: ProductVariant[];
  tags: string[];
  printAreas: { id: string; name: string }[];
}

interface ProductDetailClientProps {
  product: Product;
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);

  const basePriceDisplay = (product.basePrice / 100).toFixed(2);
  const totalPriceDisplay = (
    product.basePrice + (selectedSize ? (selectedVariant?.sizes.find(s => s.name === selectedSize)?.priceModifier || 0) : 0)
  / 100).toFixed(2);

  // Prepare gallery images with type classification
  const galleryImages = product.images.map((src, idx) => ({
    src,
    type: idx === 0 ? "product" as const : (idx < 3 ? "model" as const : "detail" as const),
    alt: `${product.name} - Image ${idx + 1}`
  }));

  // Sample outfit vibes data
  const outfitVibes = [
    {
      id: "vibe-1",
      title: "Street Style",
      description: "Perfect for urban casual wear",
      items: ["Distressed jeans", "High top sneakers", "Crossbody bag"],
      image: "/images/products/polo_款式1/模特图/image9.jpeg"
    },
    {
      id: "vibe-2",
      title: "Weekend Casual",
      description: "Relaxed weekend ensemble",
      items: ["Chino pants", "White sneakers", "Baseball cap"],
      image: "/images/products/polo_款式2/模特图/image8.png"
    },
    {
      id: "vibe-3",
      title: "Smart Casual",
      description: "Polished yet relaxed look",
      items: ["Tailored shorts", "Loafers", "Minimal watch"],
      image: "/images/products/polo_款式2/模特图/image9.png"
    }
  ];

  const handleColorChange = (variant: ProductVariant) => {
    setSelectedVariant(variant);
    setSelectedSize(null);
  };

  const currentSizePrice = selectedSize 
    ? (product.variants[0].sizes.find(s => s.name === selectedSize)?.priceModifier || 0) 
    : 0;

  return (
    <div className="min-h-screen bg-zebra-white">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-zebra-gray-400 mb-8">
        <Link href="/shop" className="hover:text-zebra-black">Shop</Link>
        <span>/</span>
        <Link href={`/shop?category=${product.category}`} className="hover:text-zebra-black capitalize">
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-zebra-black">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Left - Product Gallery */}
        <div className="space-y-4">
          <ProductGallery images={galleryImages} productName={product.name} />
        </div>

        {/* Right - Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-heading font-bold mb-2">
              {product.name}
            </h1>
            <div className="flex items-center gap-3 mb-3">
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <span key={s} className="text-zebra-yellow">★</span>
                ))}
              </div>
              <span className="text-sm text-zebra-gray-400">4.9 (128 reviews)</span>
            </div>
            <p className="text-zebra-gray-500 leading-relaxed">
              {product.description}
            </p>
            <div className="mt-3">
              <ProductStyleTags tags={product.tags} />
            </div>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold">${totalPriceDisplay}</span>
            {currentSizePrice > 0 && (
              <span className="text-lg text-zebra-gray-400">+${(currentSizePrice / 100).toFixed(0)}</span>
            )}
            <span className="text-lg text-zebra-gray-400 line-through">
              ${(parseFloat(basePriceDisplay) * 1.3).toFixed(2)}
            </span>
          </div>

          {/* Color Selection */}
          <div>
            <label className="text-sm font-semibold mb-3 block">
              Color: <span className="font-normal">{selectedVariant?.colorName}</span>
            </label>
            <div className="flex gap-3">
              {product.variants.map((variant) => (
                <button
                  key={variant.id}
                  onClick={() => handleColorChange(variant)}
                  className={`w-12 h-12 rounded-full border-2 transition-all ${
                    variant.id === selectedVariant?.id
                      ? "border-zebra-yellow ring-2 ring-zebra-yellow ring-offset-2"
                      : "border-zebra-gray-200 hover:border-zebra-gray-400"
                  }`}
                  style={{ background: variant.color }}
                  title={variant.colorName}
                />
              ))}
            </div>
          </div>

          {/* Size Selection */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-sm font-semibold">Size</label>
              <button className="text-xs text-zebra-yellow font-medium underline">
                Size Guide
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {selectedVariant?.sizes.map((size) => (
                <button
                  key={size.name}
                  onClick={() => size.inStock && setSelectedSize(size.name)}
                  disabled={!size.inStock}
                  className={`px-4 py-2.5 rounded-lg border text-sm font-medium transition-all ${
                    !size.inStock
                      ? "border-zebra-gray-200 text-zebra-gray-300 line-through cursor-not-allowed"
                      : selectedSize === size.name
                      ? "border-zebra-yellow bg-zebra-yellow/10 text-zebra-black"
                      : "border-zebra-gray-200 hover:border-zebra-black"
                  }`}
                >
                  {size.name}
                </button>
              ))}
            </div>
          </div>

          {/* Add to Cart */}
          <div className="flex gap-3 pt-2">
            <Button 
              variant="default" 
              size="lg" 
              className="flex-1 bg-zebra-black hover:bg-zebra-black/90 text-white"
              disabled={!selectedSize}
            >
              {!selectedSize ? "Select a size" : "Add to Cart"}
            </Button>
            <Button variant="outline" size="lg" className="border-zebra-gray-200">
              <Heart className="w-5 h-5" />
            </Button>
            <Button variant="outline" size="lg" className="border-zebra-gray-200">
              <Share2 className="w-5 h-5" />
            </Button>
          </div>

          {/* Quick Add-on Services */}
          <div className="bg-zebra-gray-50 rounded-xl p-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-zebra-yellow/20 flex items-center justify-center">
                <span className="text-lg">🎨</span>
              </div>
              <div className="flex-1">
                <p className="font-medium text-sm">Custom Design Available</p>
                <p className="text-xs text-zebra-gray-500">Upload your own design or create one</p>
              </div>
              <Check className="w-5 h-5 text-green-500" />
            </div>
            <Link href={`/design-studio?product=${product.id}`}>
              <Button variant="secondary" size="sm" className="w-full">
                Start Designing →
              </Button>
            </Link>
          </div>

          {/* Product Details Accordion */}
          <div className="border-t border-zebra-gray-100 pt-6 space-y-4">
            {[
              {
                title: "Product Details",
                content: `• Material: 100% Premium Cotton\n• Weight: 180gsm (T-Shirt), 320gsm (Hoodie)\n• Fit: Unisex, True to size\n• Care: Machine washable\n• Production: DTG digital printing`,
              },
              {
                title: "Shipping Info",
                content: `• Production time: 48-72 hours\n• Standard shipping: 5-10 business days\n• Express shipping: 2-5 business days\n• Free shipping on orders over $75`,
              },
              {
                title: "Return Policy",
                content: `• 30-day return on unworn items\n• Custom designed items are final sale\n• Damaged items replaced free of charge`,
              },
            ].map((section, i) => (
              <details key={i} className="group">
                <summary className="flex items-center justify-between cursor-pointer py-3 font-semibold text-sm">
                  {section.title}
                  <span className="text-zebra-gray-400 group-open:rotate-180 transition-transform">
                    ▾
                  </span>
                </summary>
                <div className="text-sm text-zebra-gray-500 pb-4 whitespace-pre-line">
                  {section.content}
                </div>
              </details>
            ))}
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-zebra-gray-100">
            {[
              { icon: Truck, label: "Free Shipping $75+" },
              { icon: RotateCcw, label: "30-Day Returns" },
              { icon: Shield, label: "Quality Guarantee" },
            ].map((badge, i) => (
              <div key={i} className="text-center">
                <badge.icon className="w-5 h-5 mx-auto mb-2 text-zebra-gray-400" />
                <span className="text-xs text-zebra-gray-500">{badge.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Outfit Vibe Section */}
      <div className="mt-16">
        <OutfitVibe productId={product.id} vibes={outfitVibes} />
      </div>
    </div>
  );
}