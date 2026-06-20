"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { Logo } from "@/components/logo";
import {
  Shirt,
  Upload,
  RotateCw,
  ZoomIn,
  ZoomOut,
  Trash2,
  Download,
  MessageCircle,
  ChevronRight,
  X,
  Check,
  Send,
} from "lucide-react";
import { DESIGN_PRODUCTS, getProductById, WHATSAPP_NUMBER, type DesignProduct } from "@/lib/design-products";

export default function DesignPage() {
  const { locale, t } = useLanguage();
  const isZh = locale === "zh";

  // State
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedProduct, setSelectedProduct] = useState<DesignProduct>(DESIGN_PRODUCTS[0]);
  const [selectedColor, setSelectedColor] = useState(selectedProduct.colors[0]);
  const [selectedPrintArea, setSelectedPrintArea] = useState(selectedProduct.printAreas[0]);
  const [uploadedLogo, setUploadedLogo] = useState<string | null>(null);
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Quote form state
  const [quoteForm, setQuoteForm] = useState({
    email: "",
    whatsapp: "",
    quantity: "",
    companyName: "",
    country: "",
    notes: "",
  });

  // Handle product change
  const handleProductChange = (productId: string) => {
    const product = getProductById(productId);
    if (product) {
      setSelectedProduct(product);
      setSelectedColor(product.colors[0]);
      setSelectedPrintArea(product.printAreas[0]);
      setUploadedLogo(null);
      setCurrentStep(1);
    }
  };

  // Handle logo upload
  const handleLogoUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target?.result as string;
      setUploadedLogo(dataUrl);
      setCurrentStep(3);
    };
    reader.readAsDataURL(file);
  }, []);

  // Canvas controls (simplified - no actual Fabric.js for now)
  const handleZoomIn = () => {
    // Placeholder - actual zoom would work with Fabric.js canvas
    console.log("Zoom in");
  };

  const handleZoomOut = () => {
    console.log("Zoom out");
  };

  const handleRotate = () => {
    console.log("Rotate");
  };

  const handleDelete = () => {
    setUploadedLogo(null);
    setCurrentStep(2);
  };

  const handleDownload = () => {
    // Placeholder - would generate and download image
    alert(isZh ? "下载功能开发中..." : "Download feature coming soon...");
  };

  // Get current print area bounds for display
  const getPrintAreaBounds = () => {
    const bounds = selectedPrintArea.bounds;
    return {
      left: `${bounds.left}%`,
      top: `${bounds.top}%`,
      width: `${bounds.width}%`,
      height: `${bounds.height}%`,
    };
  };

  // WhatsApp message with details
  const getWhatsAppMessage = () => {
    const productName = isZh
      ? (selectedProduct.id === "polo" ? "Polo衫" : "T恤")
      : selectedProduct.name;

    const msg = isZh
      ? `您好，我想定制${productName}。\n\n产品：${productName}\n颜色：${selectedColor.name}\n数量：${quoteForm.quantity || "待定"}\n\n设计：已在网站上传Logo。\n\n请问可以给我报价吗？`
      : `Hi, I want to customize ${productName}.\n\nProduct: ${productName}\nColor: ${selectedColor.name}\nQuantity: ${quoteForm.quantity || "TBD"}\n\nDesign: I've uploaded my logo on your website.\n\nCan you send me a quote?`;

    return encodeURIComponent(msg);
  };

  // Handle quote submission
  const handleQuoteSubmit = async () => {
    if (!quoteForm.email && !quoteForm.whatsapp) {
      alert(isZh ? "请提供邮箱或WhatsApp号码" : "Please provide email or WhatsApp number");
      return;
    }

    setIsSubmitting(true);

    try {
      const productName = selectedProduct.id === "polo" ? "polo" : "tshirt";

      const response = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: quoteForm.companyName || "Anonymous",
          companyName: quoteForm.companyName || "N/A",
          email: quoteForm.email || "N/A",
          whatsapp: quoteForm.whatsapp || "N/A",
          country: quoteForm.country || "N/A",
          productType: productName,
          quantity: quoteForm.quantity || "N/A",
          printingMethod: "Not specified",
          industry: "N/A",
          notes: quoteForm.notes || "",
          logoUrl: uploadedLogo || null,
        }),
      });

      if (response.ok) {
        // Open WhatsApp with pre-filled message
        const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${getWhatsAppMessage()}`;
        window.open(whatsappUrl, "_blank");
        setShowQuoteModal(false);
      }
    } catch (error) {
      console.error("Failed to submit quote:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Get translated product name
  const getProductName = (productId: string) => {
    if (productId === "polo") return isZh ? "Polo衫" : "Polo Shirt";
    return isZh ? "T恤" : "T-Shirt";
  };

  // Design ready message
  const getDesignReadyMessage = () => {
    if (!uploadedLogo) return null;
    return isZh ? "✨ 您的设计已完成！" : "✨ Your design is ready!";
  };

  // CTA text
  const getCTA1Text = () => isZh ? "免费获取报价" : "Get Free Quote Now";
  const getCTA2Text = () => isZh ? "WhatsApp立即咨询" : "Talk on WhatsApp Now";
  // Get translated placement name
  const getPlacementName = (placement: string) => {
    const names: Record<string, Record<string, string>> = {
      leftChest: { en: "Left Chest", zh: "左胸口" },
      center: { en: "Center", zh: "居中" },
      back: { en: "Back", zh: "背面" },
    };
    return names[placement]?.[isZh ? "zh" : "en"] || placement;
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header - Simple & Clean */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Logo variant="black" />
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <LanguageSwitcher />
            <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">
              <Button size="sm" className="bg-[#25D366] hover:bg-[#20bd5a] text-white gap-2 px-3 sm:px-4">
                <MessageCircle className="w-4 h-4" />
                <span className="hidden sm:inline">WhatsApp</span>
              </Button>
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section - Enhanced with guidance */}
      <section className="pt-28 pb-6 px-4 sm:px-6 text-center overflow-hidden">
        {uploadedLogo ? (
          <div className="inline-flex max-w-full items-center gap-2 px-4 py-2 bg-green-50 border border-green-200 rounded-full text-green-700 text-sm font-medium mb-4 overflow-hidden">
            <Check className="w-4 h-4" />
            {isZh ? "您的设计已完成！立即获取报价" : "Your design is ready! Get your quote now"}
          </div>
        ) : (
          <div className="inline-flex max-w-full items-center gap-2 px-4 py-2 bg-yellow-50 border border-yellow-200 rounded-full text-yellow-700 text-sm font-medium mb-4 overflow-hidden">
            <Upload className="w-4 h-4" />
            {isZh ? "上传Logo，立即看到真实效果图" : "Upload your logo and see it on a real shirt instantly"}
          </div>
        )}
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3 leading-tight">
          {uploadedLogo 
            ? (isZh ? "设计已完成！" : "Your Design is Ready!")
            : (isZh ? "设计您的专属Polo衫 / T恤" : "Design Your Custom Polo Shirts / T-Shirts")
          }
        </h1>
        <p className="text-gray-500 text-lg max-w-xl mx-auto">
          {uploadedLogo
            ? (isZh ? "查看效果，然后获取免费报价或直接咨询" : "Preview your design, then get a free quote or chat with us")
            : (isZh ? "上传您的Logo，立即查看效果图，专业团队支持" : "Upload your logo & see it instantly. Expert support included.")
          }
        </p>
      </section>

      {/* Main Content - Left/Right Layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Side - Visual Preview */}
          <div className="order-1">
            <div className="sticky top-24">
              {/* Product Display - Real Mockup Photo */}
              <div
                className="aspect-[3/4] rounded-3xl overflow-hidden flex items-center justify-center relative bg-gray-50"
              >
                {/* Real garment mockup photo */}
                <img
                  src={selectedColor.image}
                  alt={`${selectedProduct.name} - ${selectedColor.name}`}
                  className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Print Area Indicator */}
                {selectedPrintArea && (
                  <div
                    className="absolute border-2 border-[#FFD100] border-dashed rounded-lg pointer-events-none"
                    style={{
                      left: `${selectedPrintArea.bounds.left}%`,
                      top: `${selectedPrintArea.bounds.top}%`,
                      width: `${selectedPrintArea.bounds.width}%`,
                      height: `${selectedPrintArea.bounds.height}%`,
                      backgroundColor: "rgba(255,209,0,0.08)",
                    }}
                  />
                )}

                {/* Logo Overlay - When uploaded */}
                {uploadedLogo && (
                  <div
                    className="absolute pointer-events-none"
                    style={{
                      left: `${selectedPrintArea.bounds.left + selectedPrintArea.bounds.width * 0.1}%`,
                      top: `${selectedPrintArea.bounds.top + selectedPrintArea.bounds.height * 0.1}%`,
                      width: `${selectedPrintArea.bounds.width * 0.8}%`,
                      height: `${selectedPrintArea.bounds.height * 0.8}%`,
                    }}
                  >
                    <img
                      src={uploadedLogo}
                      alt="Your Logo"
                      className="w-full h-full object-contain"
                    />
                  </div>
                )}

                {/* Color Badge */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm font-medium shadow-sm">
                  {selectedColor.name}
                </div>

                {/* Print Area Badge */}
                <div className="absolute top-4 left-4 bg-yellow-400 text-black px-3 py-1.5 rounded-full text-sm font-bold">
                  {getPlacementName(selectedPrintArea.position)}
                </div>
              </div>

              {/* Color Selector */}
              <div className="mt-6">
                <p className="text-sm font-medium mb-3">{t("design.color")}</p>
                <div className="flex gap-3">
                  {selectedProduct.colors.map((color) => (
                    <button
                      key={color.id}
                      onClick={() => setSelectedColor(color)}
                      className={`w-12 h-12 rounded-full border-2 transition-all ${
                        selectedColor.id === color.id
                          ? "border-black ring-2 ring-black ring-offset-2"
                          : "border-gray-200 hover:scale-110"
                      }`}
                      style={{ background: color.hex }}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>

              {/* Print Area Selector */}
              <div className="mt-6">
                <p className="text-sm font-medium mb-3">{t("design.printPlacement")}</p>
                <div className="flex gap-2">
                  {selectedProduct.printAreas.map((area) => (
                    <button
                      key={area.id}
                      onClick={() => setSelectedPrintArea(area)}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        selectedPrintArea.id === area.id
                          ? "bg-black text-white"
                          : "bg-gray-100 hover:bg-gray-200"
                      }`}
                    >
                      {getPlacementName(area.position)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Step-by-Step Controls */}
          <div className="order-2">
            <div className="space-y-6">
              {/* Step 1: Choose Product */}
              <div
                className={`p-6 rounded-2xl border-2 transition-all ${
                  currentStep >= 1 ? "border-gray-200 bg-gray-50" : "border-gray-100"
                }`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      currentStep > 1 ? "bg-green-500 text-white" : "bg-black text-white"
                    }`}
                  >
                    {currentStep > 1 ? <Check className="w-4 h-4" /> : "1"}
                  </div>
                  <h3 className="font-bold text-lg">{t("design.steps.chooseProduct")}</h3>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {DESIGN_PRODUCTS.map((product) => (
                    <button
                      key={product.id}
                      onClick={() => handleProductChange(product.id)}
                      className={`p-4 rounded-xl border-2 text-left transition-all ${
                        selectedProduct.id === product.id
                          ? "border-black bg-white"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div
                        className="w-full h-20 rounded-lg mb-2 flex items-center justify-center"
                        style={{
                          background: product.id === "polo" ? "#f5f5f5" : "#e5e5e5",
                        }}
                      >
                        <Shirt className="w-10 h-10 text-gray-400" />
                      </div>
                      <p className="font-medium text-sm">{getProductName(product.id)}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Upload Logo */}
              <div
                className={`p-6 rounded-2xl border-2 transition-all ${
                  currentStep >= 2 ? "border-gray-200 bg-gray-50" : "border-gray-100"
                }`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                      currentStep > 2 ? "bg-green-500 text-white" : "bg-black text-white"
                    }`}
                  >
                    {currentStep > 2 ? <Check className="w-4 h-4" /> : "2"}
                  </div>
                  <h3 className="font-bold text-lg">{t("design.steps.uploadLogo")}</h3>
                </div>

                <label className="block">
                  <div className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
                    uploadedLogo 
                      ? "border-green-400 bg-green-50" 
                      : "border-gray-300 hover:border-black hover:bg-gray-50"
                  }`}>
                    {uploadedLogo ? (
                      <div className="flex flex-col items-center">
                        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-3">
                          <Check className="w-8 h-8 text-green-600" />
                        </div>
                        <p className="font-medium text-green-700">{isZh ? "Logo已上传！" : "Logo uploaded!"}</p>
                        <p className="text-xs text-gray-400 mt-1">{isZh ? "点击可更换" : "Click to replace"}</p>
                      </div>
                    ) : (
                      <>
                        <div className="w-16 h-16 bg-yellow-50 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Upload className="w-8 h-8 text-yellow-600" />
                        </div>
                        <p className="font-bold text-lg mb-1">{t("design.upload.button")}</p>
                        <p className="text-sm text-gray-400 mb-2">{t("design.upload.hint")}</p>
                        <p className="text-xs text-gray-300">{isZh ? "PNG, JPG, SVG 均可" : "PNG, JPG, SVG accepted"}</p>
                      </>
                    )}
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    className="hidden"
                  />
                </label>

                {!uploadedLogo && (
                  <p className="text-center mt-3 text-sm text-gray-500">
                    {isZh 
                      ? "💡 上传后立即看到您的Logo在衣服上的效果"
                      : "💡 Upload to see your logo on a real shirt instantly"
                    }
                  </p>
                )}

                <p className="text-xs text-gray-400 mt-3 text-center">
                  {isZh ? "AI/CDR文件？" : "AI/CDR files?"}{" "}
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(isZh ? "I have AI/CDR format logo file to send." : "Hi, I have a vector logo file (AI/CDR) to send.")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-black underline font-medium"
                  >
                    {t("design.upload.vectorLink")}
                  </a>
                </p>
              </div>

              {/* Step 3: Adjust Logo */}
              <div
                className={`p-6 rounded-2xl border-2 transition-all ${
                  currentStep >= 3 ? "border-gray-200 bg-gray-50" : "border-gray-100"
                }`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold bg-black text-white">
                    3
                  </div>
                  <h3 className="font-bold text-lg">{t("design.steps.adjustLogo")}</h3>
                </div>

                <p className="text-sm text-gray-500 mb-4">
                  {t("design.adjust.hint")}
                </p>

                {/* Control Buttons */}
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={handleZoomIn}
                    disabled={!uploadedLogo}
                    className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <ZoomIn className="w-4 h-4" />
                    {t("design.adjust.larger")}
                  </button>
                  <button
                    onClick={handleZoomOut}
                    disabled={!uploadedLogo}
                    className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <ZoomOut className="w-4 h-4" />
                    {t("design.adjust.smaller")}
                  </button>
                  <button
                    onClick={handleRotate}
                    disabled={!uploadedLogo}
                    className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <RotateCw className="w-4 h-4" />
                    {t("design.adjust.rotate")}
                  </button>
                  <button
                    onClick={handleDelete}
                    disabled={!uploadedLogo}
                    className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium hover:bg-red-50 hover:border-red-200 hover:text-red-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                    {t("design.adjust.delete")}
                  </button>
                </div>
              </div>

              {/* Step 4: Preview & Actions - Enhanced CTAs */}
              <div className="p-6 rounded-2xl border-2 border-black bg-black text-white">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold bg-yellow-400 text-black">
                    4
                  </div>
                  <h3 className="font-bold text-lg">{isZh ? "完成！" : "Almost Done!"}</h3>
                </div>

                {uploadedLogo ? (
                  <p className="text-sm text-gray-300 mb-4">
                    {isZh 
                      ? "✨ 您的设计已完成！现在获取免费报价，或直接WhatsApp联系我们"
                      : "✨ Your design looks great! Get a free quote now or chat with us on WhatsApp"
                    }
                  </p>
                ) : (
                  <p className="text-sm text-gray-400 mb-4">
                    {isZh ? "请先上传您的Logo" : "Please upload your logo first"}
                  </p>
                )}

                <div className="flex gap-3 mb-3">
                  <button
                    onClick={handleDownload}
                    disabled={!uploadedLogo}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-white text-black rounded-xl text-sm font-bold hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    {t("design.preview.download")}
                  </button>
                  <button
                    onClick={() => setShowQuoteModal(true)}
                    disabled={!uploadedLogo}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-yellow-400 text-black rounded-xl text-sm font-bold hover:bg-yellow-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {isZh ? "免费报价 →" : "Get Free Quote →"}
                  </button>
                </div>

                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${getWhatsAppMessage()}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-4 py-3 bg-[#25D366] text-white rounded-xl text-sm font-bold hover:bg-[#20bd5a] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  {isZh ? "WhatsApp立即咨询 →" : "Talk on WhatsApp Now →"}
                </a>

                {/* Trust badges */}
                <div className="flex items-center justify-center gap-4 mt-4 pt-4 border-t border-gray-700">
                  <div className="flex items-center gap-1 text-xs text-gray-400">
                    <Check className="w-3 h-3 text-green-400" />
                    {isZh ? "免费设计" : "Free design"}
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-400">
                    <Check className="w-3 h-3 text-green-400" />
                    {isZh ? "24小时报价" : "Quote in 24h"}
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-400">
                    <Check className="w-3 h-3 text-green-400" />
                    {isZh ? "专业支持" : "Expert support"}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Modal */}
      {showQuoteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowQuoteModal(false)}
          />
          <div className="relative bg-white rounded-2xl w-full max-w-md p-8 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setShowQuoteModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-black transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <h2 className="text-2xl font-bold mb-2">{t("design.modal.title")}</h2>
            <p className="text-gray-500 text-sm mb-6">
              {t("design.modal.subtitle")}
            </p>

            {/* Design Summary */}
            <div className="bg-gray-50 rounded-xl p-4 mb-6">
              <p className="text-sm font-medium mb-2">{t("design.modal.yourDesign")}</p>
              <div className="flex gap-4">
                <div
                  className="w-16 h-16 rounded-lg flex items-center justify-center overflow-hidden"
                  style={{ backgroundColor: selectedColor.hex }}
                >
                  <Shirt className="w-8 h-8 text-gray-300" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm">{getProductName(selectedProduct.id)}</p>
                  <p className="text-xs text-gray-500">{selectedColor.name}</p>
                  <p className="text-xs text-gray-500">{getPlacementName(selectedPrintArea.position)}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">
                  {t("design.modal.emailOrWhatsApp")}
                </label>
                <input
                  type="email"
                  placeholder={t("design.modal.emailPlaceholder")}
                  value={quoteForm.email}
                  onChange={(e) => setQuoteForm({ ...quoteForm, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-all text-sm"
                />
              </div>

              <div className="text-center text-gray-400 text-sm">{t("design.modal.or")}</div>

              <div>
                <input
                  type="tel"
                  placeholder={t("design.modal.whatsappPlaceholder")}
                  value={quoteForm.whatsapp}
                  onChange={(e) => setQuoteForm({ ...quoteForm, whatsapp: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-all text-sm"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  {t("design.modal.quantity")}
                </label>
                <select
                  value={quoteForm.quantity}
                  onChange={(e) => setQuoteForm({ ...quoteForm, quantity: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-all text-sm bg-white"
                >
                  <option value="">{t("design.modal.quantityPlaceholder")}</option>
                  <option value="10-50">{isZh ? "10 - 50 件" : "10 - 50 pieces"}</option>
                  <option value="50-100">{isZh ? "50 - 100 件" : "50 - 100 pieces"}</option>
                  <option value="100-300">{isZh ? "100 - 300 件" : "100 - 300 pieces"}</option>
                  <option value="300-500">{isZh ? "300 - 500 件" : "300 - 500 pieces"}</option>
                  <option value="500+">{isZh ? "500+ 件" : "500+ pieces"}</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  {t("design.modal.companyName")}
                </label>
                <input
                  type="text"
                  placeholder={t("design.modal.companyPlaceholder")}
                  value={quoteForm.companyName}
                  onChange={(e) => setQuoteForm({ ...quoteForm, companyName: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-all text-sm"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  {t("design.modal.country")}
                </label>
                <select
                  value={quoteForm.country}
                  onChange={(e) => setQuoteForm({ ...quoteForm, country: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-all text-sm bg-white"
                >
                  <option value="">{t("design.modal.countryPlaceholder")}</option>
                  <option value="MY">{isZh ? "马来西亚" : "Malaysia"}</option>
                  <option value="SG">{isZh ? "新加坡" : "Singapore"}</option>
                  <option value="AU">{isZh ? "澳大利亚" : "Australia"}</option>
                  <option value="US">{isZh ? "美国" : "United States"}</option>
                  <option value="GB">{isZh ? "英国" : "United Kingdom"}</option>
                  <option value="CN">{isZh ? "中国" : "China"}</option>
                  <option value="OTHER">{isZh ? "其他" : "Other"}</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  {t("design.modal.notes")}
                </label>
                <textarea
                  rows={3}
                  placeholder={t("design.modal.notesPlaceholder")}
                  value={quoteForm.notes}
                  onChange={(e) => setQuoteForm({ ...quoteForm, notes: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-black focus:ring-1 focus:ring-black outline-none transition-all text-sm resize-none"
                />
              </div>

              <Button
                onClick={handleQuoteSubmit}
                disabled={isSubmitting || (!quoteForm.email && !quoteForm.whatsapp)}
                className="w-full bg-black hover:bg-gray-800 text-white h-12"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    {t("design.modal.submitting")}
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Send className="w-4 h-4" />
                    {t("design.modal.submit")}
                  </span>
                )}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-gray-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
          <div className="flex items-center gap-2">
            <Logo variant="black" showText={false} />
          </div>
          <p>{isZh ? "© 2024 ZebraCustom. 高端定制服装。" : "© 2024 ZebraCustom. Premium Custom Apparel."}</p>
        </div>
      </footer>
    </div>
  );
}
