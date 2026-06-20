"use client";

import Link from "next/link";
import { useCartStore } from "@/lib/store";
import { getProductById } from "@/lib/products";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { Shirt, Minus, Plus, Trash2, ArrowLeft, ShoppingBag } from "lucide-react";
import { useRouter } from "next/navigation";

export default function CartPage() {
  const router = useRouter();
  const { items, updateQuantity, removeItem, getSubtotal } = useCartStore();
  const subtotal = getSubtotal();

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-zebra-white">
        <header className="sticky top-0 z-50 bg-white border-b border-zebra-gray-200">
          <div className="max-w-4xl mx-auto px-6 h-16 flex items-center gap-4">
            <Logo variant="black" />
          </div>
        </header>
        <div className="max-w-4xl mx-auto px-6 py-24 text-center">
          <ShoppingBag className="w-16 h-16 mx-auto mb-6 text-zebra-gray-300" />
          <h1 className="text-2xl font-bold mb-4">Your cart is empty</h1>
          <p className="text-zebra-gray-500 mb-8">
            Looks like you haven't added anything to your cart yet.
          </p>
          <Link href="/shop">
            <Button size="lg">Start Shopping</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zebra-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-zebra-gray-200">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center gap-4">
          <Logo variant="black" />
          <div className="ml-auto">
            <span className="text-sm text-zebra-gray-400">
              {items.length} item{items.length !== 1 ? "s" : ""}
            </span>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-10">
        <h1 className="text-2xl font-heading font-bold mb-8">Shopping Cart</h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => {
              const product = getProductById(item.productId);
              const variant = product?.variants.find((v) => v.id === item.variantId);
              const variantColor = variant?.color || "#ccc";
              const variantName = variant?.colorName || "Default";
              const sizeName = item.size;

              return (
                <div
                  key={item.id}
                  className="flex gap-4 p-4 bg-white rounded-2xl border border-zebra-gray-100"
                >
                  {/* Product Visual */}
                  <div
                    className="w-28 h-28 rounded-xl flex-shrink-0 flex items-center justify-center"
                    style={{ background: variantColor }}
                  >
                    <div className="w-16 h-20 rounded-lg border-2 border-dashed border-black/10 flex items-center justify-center">
                      <Shirt className="w-8 h-8 text-black/10" />
                    </div>
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-semibold">{product?.name}</h3>
                        <p className="text-sm text-zebra-gray-400">
                          {variantName} · Size {sizeName}
                        </p>
                        {item.design && (
                          <p className="text-xs text-zebra-yellow mt-1">
                            🎨 Custom design
                          </p>
                        )}
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-zebra-gray-300 hover:text-red-500 transition-colors p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      {/* Quantity */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 rounded-lg border border-zebra-gray-200 flex items-center justify-center hover:bg-zebra-gray-50"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 rounded-lg border border-zebra-gray-200 flex items-center justify-center hover:bg-zebra-gray-50"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Price */}
                    <div className="text-right">
                      <span className="font-bold">
                        ${((item.unitPrice * item.quantity) / 100).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-sm text-zebra-gray-500 hover:text-zebra-black mt-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Continue Shopping
            </Link>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-zebra-gray-100 p-6 sticky top-24">
              <h2 className="font-semibold mb-4">Order Summary</h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-zebra-gray-500">Subtotal</span>
                  <span>${(subtotal / 100).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zebra-gray-500">Shipping</span>
                  <span className="text-green-600">Free</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zebra-gray-500">Tax</span>
                  <span>Calculated at checkout</span>
                </div>
              </div>

              <div className="h-px bg-zebra-gray-100 my-4" />

              <div className="flex justify-between font-bold text-lg mb-6">
                <span>Total</span>
                <span>${(subtotal / 100).toFixed(2)}</span>
              </div>

              <Button
                className="w-full"
                size="lg"
                onClick={() => router.push("/checkout")}
              >
                Proceed to Checkout
              </Button>

              {/* Trust Signals */}
              <div className="mt-6 space-y-2">
                <div className="flex items-center gap-2 text-xs text-zebra-gray-400">
                  <span>🔒</span> Secure checkout powered by Stripe
                </div>
                <div className="flex items-center gap-2 text-xs text-zebra-gray-400">
                  <span>↩️</span> 30-day easy returns
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
