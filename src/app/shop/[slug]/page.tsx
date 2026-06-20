import { notFound } from "next/navigation";
import { getProductBySlug, PRODUCTS } from "@/lib/products";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { ProductDetailClient } from "@/components/product/ProductDetailClient";
import Link from "next/link";
import { Shirt, Heart, Share2, Truck, RotateCcw, Shield } from "lucide-react";

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-zebra-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-zebra-gray-200">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Logo variant="black" />
          <div className="flex items-center gap-3">
            <Link href="/cart">
              <Button variant="ghost" size="icon">🛒</Button>
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-10">
        <ProductDetailClient product={product} />
      </div>
    </div>
  );
}