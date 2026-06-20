"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PRODUCTS, CATEGORIES } from "@/lib/products";
import { Logo } from "@/components/logo";
import { ProductGrid } from "@/components/product/ProductShowcase";
import { Filter, Grid, List } from "lucide-react";
import { useState } from "react";

export default function ShopPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredProducts = selectedCategory
    ? PRODUCTS.filter((p) => p.category === selectedCategory)
    : PRODUCTS;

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

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-heading font-bold mb-2">Shop All Products</h1>
          <p className="text-zebra-gray-500">
            {filteredProducts.length} products · Premium quality POD apparel
          </p>
        </div>

        <div className="flex gap-8">
          {/* Sidebar - Categories */}
          <aside className="w-48 flex-shrink-0 hidden md:block">
            <h3 className="font-semibold mb-4 text-sm uppercase tracking-wide text-zebra-gray-400">
              Categories
            </h3>
            <ul className="space-y-1">
              <li>
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={`block w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    !selectedCategory
                      ? "bg-zebra-yellow text-zebra-black"
                      : "hover:bg-zebra-gray-50"
                  }`}
                >
                  All Products
                </button>
              </li>
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`block w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      selectedCategory === cat.id
                        ? "bg-zebra-yellow text-zebra-black"
                        : "hover:bg-zebra-gray-50"
                    }`}
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          {/* Product Grid */}
          <main className="flex-1">
            {/* Filter Bar */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-zebra-gray-200 text-sm hover:bg-zebra-gray-50">
                  <Filter className="w-4 h-4" />
                  Filter
                </button>
                <span className="text-sm text-zebra-gray-400">
                  {filteredProducts.length} results
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === "grid" ? "bg-zebra-gray-100" : "hover:bg-zebra-gray-100"
                  }`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === "list" ? "bg-zebra-gray-100" : "hover:bg-zebra-gray-100"
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Products */}
            <ProductGrid products={filteredProducts} layout={viewMode} />
          </main>
        </div>
      </div>
    </div>
  );
}