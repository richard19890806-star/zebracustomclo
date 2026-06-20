"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { Shirt, Upload, MessageCircle, ChevronRight, Check, Send, ArrowLeft } from "lucide-react";

export default function GetQuotePage() {
  const [step, setStep] = useState<"form" | "success">("form");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadedLogo, setUploadedLogo] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    companyName: "",
    email: "",
    whatsapp: "",
    country: "",
    productType: "",
    quantity: "",
    printingMethod: "",
    industry: "",
    needByDate: "",
    notes: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleLogoUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setUploadedLogo(ev.target?.result as string);
    };
    reader.readAsDataURL(file);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, logoUrl: uploadedLogo }),
      });
      
      if (!response.ok) throw new Error("Failed to submit");
      
      setStep("success");
    } catch (error) {
      console.error("Submit error:", error);
      alert("Failed to submit. Please try again or contact us via WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (step === "success") {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-6">
        <div className="max-w-md w-full text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-8 h-8 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold mb-4">Quote Request Received!</h1>
          <p className="text-gray-500 mb-2">
            Thank you, {formData.name}. We've received your quote request.
          </p>
          <p className="text-gray-500 mb-8">
            Our team will review your requirements and send you a personalized quote 
            within <span className="font-semibold">24 hours</span>.
          </p>
          
          <div className="bg-gray-50 rounded-2xl p-6 mb-8 text-left">
            <h3 className="font-semibold mb-4">What happens next?</h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li className="flex items-center gap-3">
                <div className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-xs">1</div>
                We review your logo and requirements
              </li>
              <li className="flex items-center gap-3">
                <div className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-xs">2</div>
                Create a free mockup design for you
              </li>
              <li className="flex items-center gap-3">
                <div className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-xs">3</div>
                Send you a detailed quote via WhatsApp/Email
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <a href="https://wa.me/8617720207293" target="_blank" rel="noopener noreferrer">
              <Button className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white gap-2">
                <MessageCircle className="w-5 h-5" />
                Chat with Us on WhatsApp
              </Button>
            </a>
            <Link href="/">
              <Button variant="outline" className="w-full">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-3xl mx-auto px-6 h-16 flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2 text-gray-500 hover:text-black transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm">Back</span>
          </Link>
          <div className="flex-1" />
          <Logo variant="black" showText={false} />
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-6 py-12">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold tracking-tight mb-3">Get a Free Quote</h1>
          <p className="text-gray-500">
            Fill in your requirements below and we'll send you a personalized quote within 24 hours.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Contact Information */}
          <div className="bg-white rounded-2xl p-8 border border-gray-200">
            <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
              <span className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-xs">1</span>
              Contact Information
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Name *</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-all text-sm"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Company Name *</label>
                <input
                  type="text"
                  name="companyName"
                  required
                  value={formData.companyName}
                  onChange={handleChange}
                  placeholder="Your company name"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-all text-sm"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Email *</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-all text-sm"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">WhatsApp Number *</label>
                <input
                  type="tel"
                  name="whatsapp"
                  required
                  value={formData.whatsapp}
                  onChange={handleChange}
                  placeholder="+1 234 567 8900"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-all text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <label className="text-sm font-medium mb-2 block">Country *</label>
                <select
                  name="country"
                  required
                  value={formData.country}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-all text-sm bg-white"
                >
                  <option value="">Select your country</option>
                  <option value="MY">Malaysia</option>
                  <option value="SG">Singapore</option>
                  <option value="AU">Australia</option>
                  <option value="US">United States</option>
                  <option value="GB">United Kingdom</option>
                  <option value="CN">China</option>
                  <option value="HK">Hong Kong</option>
                  <option value="TW">Taiwan</option>
                  <option value="JP">Japan</option>
                  <option value="KR">South Korea</option>
                  <option value="TH">Thailand</option>
                  <option value="VN">Vietnam</option>
                  <option value="PH">Philippines</option>
                  <option value="ID">Indonesia</option>
                  <option value="OTHER">Other</option>
                </select>
              </div>
            </div>
          </div>

          {/* Order Details */}
          <div className="bg-white rounded-2xl p-8 border border-gray-200">
            <h2 className="text-lg font-bold mb-6 flex items-center gap-2">
              <span className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-xs">2</span>
              Order Details
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Product Type *</label>
                <select
                  name="productType"
                  required
                  value={formData.productType}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-all text-sm bg-white"
                >
                  <option value="">Select product</option>
                  <option value="polo">Polo Shirt</option>
                  <option value="tshirt">T-Shirt</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Quantity *</label>
                <select
                  name="quantity"
                  required
                  value={formData.quantity}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-all text-sm bg-white"
                >
                  <option value="">Select quantity</option>
                  <option value="10-50">10 - 50 pieces</option>
                  <option value="50-100">50 - 100 pieces</option>
                  <option value="100-300">100 - 300 pieces</option>
                  <option value="300-500">300 - 500 pieces</option>
                  <option value="500+">500+ pieces</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Printing Method</label>
                <select
                  name="printingMethod"
                  value={formData.printingMethod}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-all text-sm bg-white"
                >
                  <option value="">Select method</option>
                  <option value="screen-printing">Screen Printing</option>
                  <option value="embroidery">Embroidery</option>
                  <option value="heat-transfer">Heat Transfer</option>
                  <option value="not-sure">Not Sure - Need Advice</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Industry</label>
                <select
                  name="industry"
                  value={formData.industry}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-all text-sm bg-white"
                >
                  <option value="">Select industry</option>
                  <option value="restaurant">Restaurant / F&B</option>
                  <option value="construction">Construction / Trades</option>
                  <option value="school">School / Education</option>
                  <option value="tech">Tech Company</option>
                  <option value="event">Event / Marketing</option>
                  <option value="retail">Retail / Store</option>
                  <option value="healthcare">Healthcare</option>
                  <option value="logistics">Logistics / Transport</option>
                  <option value="sports">Sports / Fitness</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Need By Date</label>
                <input
                  type="date"
                  name="needByDate"
                  value={formData.needByDate}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-all text-sm"
                />
              </div>
            </div>
          </div>

          {/* Logo Upload - Key Conversion Point */}
          <div className="bg-white rounded-2xl p-8 border-2 border-dashed border-gray-200">
            <h2 className="text-lg font-bold mb-2 flex items-center gap-2">
              <span className="w-6 h-6 bg-yellow-400 text-black rounded-full flex items-center justify-center text-xs">3</span>
              Upload Your Logo
            </h2>
            <p className="text-sm text-gray-500 mb-6">
              Upload your logo to get a <span className="font-semibold">FREE mockup preview</span>
            </p>
            
            <div className="flex flex-col md:flex-row gap-6 items-center">
              <label className="w-full md:w-64 h-40 border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-black transition-colors">
                {uploadedLogo ? (
                  <img src={uploadedLogo} alt="Uploaded logo" className="w-full h-full object-contain p-4" />
                ) : (
                  <>
                    <Upload className="w-8 h-8 text-gray-400 mb-2" />
                    <span className="text-sm text-gray-500">Click to upload</span>
                    <span className="text-xs text-gray-400 mt-1">PNG, JPG, SVG</span>
                  </>
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  className="hidden"
                />
              </label>
              
              {uploadedLogo && (
                <div className="flex-1 text-center md:text-left">
                  <div className="flex items-center gap-2 text-green-600 mb-2">
                    <Check className="w-5 h-5" />
                    <span className="font-medium">Logo uploaded!</span>
                  </div>
                  <p className="text-sm text-gray-500">
                    We'll create a free mockup with your logo and send it to you via WhatsApp.
                  </p>
                </div>
              )}
              
              {!uploadedLogo && (
                <div className="flex-1 text-center md:text-left">
                  <p className="text-sm text-gray-500">
                    Don't have a logo ready? No problem! Describe your design in the notes section below or 
                    <a href="https://wa.me/8617720207293" target="_blank" rel="noopener noreferrer" className="font-medium text-black underline ml-1">
                      chat with us on WhatsApp
                    </a>.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Additional Notes */}
          <div className="bg-white rounded-2xl p-8 border border-gray-200">
            <h2 className="text-lg font-bold mb-2 flex items-center gap-2">
              <span className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-xs">4</span>
              Additional Notes
            </h2>
            <p className="text-sm text-gray-500 mb-6">
              Any special requirements, design ideas, or questions?
            </p>
            <textarea
              name="notes"
              rows={4}
              value={formData.notes}
              onChange={handleChange}
              placeholder="Tell us about your project requirements, design ideas, colors, sizes needed, etc."
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-all text-sm resize-none"
            />
          </div>

          {/* Submit */}
          <div className="space-y-4">
            <Button
              type="submit"
              size="lg"
              className="w-full bg-black hover:bg-gray-800 text-white h-14 text-base"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Submitting...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Send className="w-5 h-5" />
                  Submit Quote Request
                </span>
              )}
            </Button>
            
            <p className="text-xs text-center text-gray-400">
              By submitting, you agree to be contacted via WhatsApp or email regarding your quote request.
            </p>
          </div>
        </form>

        {/* WhatsApp CTA */}
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500 mb-4">Prefer to chat directly?</p>
          <a href="https://wa.me/8617720207293" target="_blank" rel="noopener noreferrer">
            <Button variant="outline" className="border-2 border-[#25D366] text-[#25D366] hover:bg-[#25D366] hover:text-white gap-2">
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
}
