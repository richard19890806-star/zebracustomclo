"use client";

import { useState } from "react";
import Link from "next/link";
import { useCartStore } from "@/lib/store";
import { getProductById } from "@/lib/products";
import { Button } from "@/components/ui/button";
import { Shirt, Lock, ChevronLeft, Check } from "lucide-react";
import { Logo } from "@/components/logo";

export default function CheckoutPage() {
  const { items, getSubtotal, clearCart } = useCartStore();
  const subtotal = getSubtotal();
  const [step, setStep] = useState<"info" | "shipping" | "payment">("info");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [orderId] = useState(() => `ORD-${Math.random().toString(36).substring(2, 9).toUpperCase()}`);

  const [form, setForm] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    country: "US",
    postalCode: "",
    phone: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePlaceOrder = async () => {
    setIsProcessing(true);

    // Simulate Stripe payment processing
    await new Promise((resolve) => setTimeout(resolve, 2500));

    // In production, this would:
    // 1. Create a Stripe Checkout session or PaymentIntent
    // 2. Process the payment
    // 3. Create the order in the database
    // 4. Trigger production webhook

    setIsProcessing(false);
    setIsComplete(true);
    clearCart();
  };

  if (isComplete) {
    return (
      <div className="min-h-screen bg-zebra-white flex items-center justify-center p-6">
        <div className="max-w-lg w-full text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-green-600" />
          </div>
          <h1 className="text-3xl font-heading font-bold mb-4">Order Confirmed!</h1>
          <p className="text-zebra-gray-500 mb-2">
            Thank you for your order. Your custom apparel is being prepared.
          </p>
          <p className="text-sm text-zebra-gray-400 mb-8">
            Order ID: <span className="font-mono font-medium">{orderId}</span>
          </p>
          <div className="bg-zebra-gray-50 rounded-2xl p-6 mb-8 text-left">
            <h3 className="font-semibold mb-3">What happens next?</h3>
            <ul className="space-y-2 text-sm text-zebra-gray-500">
              <li className="flex items-center gap-2">✓ Production starts within 24 hours</li>
              <li className="flex items-center gap-2">✓ Quality check before shipping</li>
              <li className="flex items-center gap-2">✓ Email tracking once dispatched</li>
              <li className="flex items-center gap-2">✓ Estimated delivery: 5-10 business days</li>
            </ul>
          </div>
          <div className="flex gap-3 justify-center">
            <Link href="/shop">
              <Button variant="outline">Continue Shopping</Button>
            </Link>
            <Link href="/">
              <Button>Back to Home</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-zebra-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Your cart is empty</h1>
          <Link href="/shop"><Button>Start Shopping</Button></Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zebra-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-zebra-gray-200">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/cart" className="flex items-center gap-2 text-zebra-gray-500 hover:text-zebra-black">
              <ChevronLeft className="w-5 h-5" />
              <span className="text-sm">Back to Cart</span>
            </Link>
          </div>
          <Logo variant="black" />
          <div className="flex items-center gap-1 text-sm text-zebra-gray-400">
            <Lock className="w-4 h-4" />
            Secure Checkout
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-10">
        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-4 mb-12">
          {["info", "shipping", "payment"].map((s, i) => (
            <div key={s} className="flex items-center gap-4">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  step === s
                    ? "bg-zebra-yellow text-zebra-black"
                    : i < ["info", "shipping", "payment"].indexOf(step)
                    ? "bg-green-500 text-white"
                    : "bg-zebra-gray-200 text-zebra-gray-400"
                }`}
              >
                {i < ["info", "shipping", "payment"].indexOf(step) ? (
                  <Check className="w-4 h-4" />
                ) : (
                  i + 1
                )}
              </div>
              <span className={`text-sm font-medium capitalize hidden sm:block ${
                step === s ? "text-zebra-black" : "text-zebra-gray-400"
              }`}>
                {s}
              </span>
              {i < 2 && <div className="w-12 h-px bg-zebra-gray-200" />}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form Area */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl border border-zebra-gray-100 p-8">
              {step === "info" && (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold">Contact Information</h2>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleInputChange}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-zebra-gray-200 focus:border-zebra-yellow focus:ring-2 focus:ring-zebra-yellow/20 outline-none transition-all"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">First Name</label>
                      <input
                        type="text"
                        name="firstName"
                        value={form.firstName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl border border-zebra-gray-200 focus:border-zebra-yellow focus:ring-2 focus:ring-zebra-yellow/20 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Last Name</label>
                      <input
                        type="text"
                        name="lastName"
                        value={form.lastName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl border border-zebra-gray-200 focus:border-zebra-yellow focus:ring-2 focus:ring-zebra-yellow/20 outline-none transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Phone (optional)</label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleInputChange}
                      placeholder="+1 (555) 000-0000"
                      className="w-full px-4 py-3 rounded-xl border border-zebra-gray-200 focus:border-zebra-yellow focus:ring-2 focus:ring-zebra-yellow/20 outline-none transition-all"
                    />
                  </div>
                  <Button className="w-full" size="lg" onClick={() => setStep("shipping")}>
                    Continue to Shipping
                  </Button>
                </div>
              )}

              {step === "shipping" && (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold">Shipping Address</h2>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Street Address</label>
                    <input
                      type="text"
                      name="address"
                      value={form.address}
                      onChange={handleInputChange}
                      placeholder="123 Main Street"
                      className="w-full px-4 py-3 rounded-xl border border-zebra-gray-200 focus:border-zebra-yellow focus:ring-2 focus:ring-zebra-yellow/20 outline-none transition-all"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">City</label>
                      <input
                        type="text"
                        name="city"
                        value={form.city}
                        onChange={handleInputChange}
                        placeholder="New York"
                        className="w-full px-4 py-3 rounded-xl border border-zebra-gray-200 focus:border-zebra-yellow focus:ring-2 focus:ring-zebra-yellow/20 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Postal Code</label>
                      <input
                        type="text"
                        name="postalCode"
                        value={form.postalCode}
                        onChange={handleInputChange}
                        placeholder="10001"
                        className="w-full px-4 py-3 rounded-xl border border-zebra-gray-200 focus:border-zebra-yellow focus:ring-2 focus:ring-zebra-yellow/20 outline-none transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Country</label>
                    <select
                      name="country"
                      value={form.country}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-zebra-gray-200 focus:border-zebra-yellow focus:ring-2 focus:ring-zebra-yellow/20 outline-none transition-all bg-white"
                    >
                      <option value="US">United States</option>
                      <option value="CA">Canada</option>
                      <option value="GB">United Kingdom</option>
                      <option value="AU">Australia</option>
                      <option value="CN">China</option>
                      <option value="JP">Japan</option>
                    </select>
                  </div>
                  <div className="flex gap-3">
                    <Button variant="outline" className="flex-1" onClick={() => setStep("info")}>
                      Back
                    </Button>
                    <Button className="flex-1" size="lg" onClick={() => setStep("payment")}>
                      Continue to Payment
                    </Button>
                  </div>
                </div>
              )}

              {step === "payment" && (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold">Payment</h2>
                  <div className="bg-zebra-gray-50 rounded-xl p-4 flex items-center gap-3">
                    <div className="w-12 h-8 bg-blue-600 rounded flex items-center justify-center text-white text-xs font-bold">
                      STRIPE
                    </div>
                    <div className="text-sm">
                      <div className="font-medium">Credit or Debit Card</div>
                      <div className="text-zebra-gray-400 text-xs">Powered by Stripe · Your payment info is secure</div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Card Number</label>
                      <input
                        type="text"
                        placeholder="4242 4242 4242 4242"
                        className="w-full px-4 py-3 rounded-xl border border-zebra-gray-200 focus:border-zebra-yellow focus:ring-2 focus:ring-zebra-yellow/20 outline-none transition-all"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Expiry</label>
                        <input
                          type="text"
                          placeholder="MM / YY"
                          className="w-full px-4 py-3 rounded-xl border border-zebra-gray-200 focus:border-zebra-yellow focus:ring-2 focus:ring-zebra-yellow/20 outline-none transition-all"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">CVC</label>
                        <input
                          type="text"
                          placeholder="123"
                          className="w-full px-4 py-3 rounded-xl border border-zebra-gray-200 focus:border-zebra-yellow focus:ring-2 focus:ring-zebra-yellow/20 outline-none transition-all"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Button variant="outline" className="flex-1" onClick={() => setStep("shipping")}>
                      Back
                    </Button>
                    <Button
                      className="flex-1"
                      size="lg"
                      onClick={handlePlaceOrder}
                      disabled={isProcessing}
                    >
                      {isProcessing ? (
                        <span className="flex items-center gap-2">
                          <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Processing...
                        </span>
                      ) : (
                        `Pay $${(subtotal / 100).toFixed(2)}`
                      )}
                    </Button>
                  </div>
                  <p className="text-xs text-center text-zebra-gray-400">
                    By placing this order, you agree to our Terms of Service and Privacy Policy.
                    Your custom designed items are final sale unless damaged.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white rounded-2xl border border-zebra-gray-100 p-6 sticky top-24">
              <h3 className="font-semibold mb-4">Order Summary</h3>
              <div className="space-y-4 max-h-64 overflow-y-auto mb-4">
                {items.map((item) => {
                  const product = getProductById(item.productId);
                  const variant = product?.variants.find((v) => v.id === item.variantId);
                  return (
                    <div key={item.id} className="flex gap-3">
                      <div
                        className="w-14 h-14 rounded-lg flex-shrink-0"
                        style={{ background: variant?.color || "#ccc" }}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium truncate">{product?.name}</div>
                        <div className="text-xs text-zebra-gray-400">
                          {variant?.colorName} · {item.size} · Qty {item.quantity}
                        </div>
                      </div>
                      <div className="text-sm font-medium">
                        ${((item.unitPrice * item.quantity) / 100).toFixed(2)}
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="h-px bg-zebra-gray-100 my-4" />
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-zebra-gray-500">Subtotal</span>
                  <span>${(subtotal / 100).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zebra-gray-500">Shipping</span>
                  <span className="text-green-600">Free</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-2 border-t border-zebra-gray-100">
                  <span>Total</span>
                  <span>${(subtotal / 100).toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
