"use client";

import { useState, useCallback, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { Logo } from "@/components/logo";
import {
  Upload,
  RotateCw,
  ZoomIn,
  ZoomOut,
  Trash2,
  Download,
  MessageCircle,
  X,
  Check,
  Send,
} from "lucide-react";
import {
  DESIGN_PRODUCTS,
  getProductById,
  WHATSAPP_NUMBER,
  type DesignProduct,
  type ModelGender,
} from "@/lib/design-products";

const warmedImageSources = new Set<string>();

function warmProductImages(product: DesignProduct) {
  const sources = [
    product.frontImage,
    product.backImage,
    ...Object.values(product.modelImages).flatMap((views) => [views.front, views.back]),
  ];

  for (const source of sources) {
    if (warmedImageSources.has(source)) continue;
    warmedImageSources.add(source);
    const image = new Image();
    image.src = source;
  }
}

export default function DesignPage() {
  const { locale, t } = useLanguage();
  const isZh = locale === "zh";

  // State
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedProduct, setSelectedProduct] = useState<DesignProduct>(DESIGN_PRODUCTS[0]);
  const [selectedPrintArea, setSelectedPrintArea] = useState(selectedProduct.printAreas[0]);
  const [selectedModelGender, setSelectedModelGender] = useState<ModelGender>("male");
  const [uploadedLogo, setUploadedLogo] = useState<string | null>(null);
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    warmProductImages(selectedProduct);
  }, [selectedProduct]);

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
      warmProductImages(product);
      setSelectedProduct(product);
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

  // WhatsApp message with details
  const getWhatsAppMessage = () => {
    const productName = isZh ? selectedProduct.nameZh : selectedProduct.name;
    const placementName = isZh ? selectedPrintArea.nameZh : selectedPrintArea.name;

    const msg = isZh
      ? `您好，我想定制${productName}。\n\n产品：${productName}\n印花位置：${placementName}\n数量：${quoteForm.quantity || "待定"}\n\n设计：已在网站上传 Logo。\n\n请问可以给我报价吗？`
      : `Hi, I want to customize ${productName}.\n\nProduct: ${productName}\nPlacement: ${placementName}\nQuantity: ${quoteForm.quantity || "TBD"}\n\nDesign: I've uploaded my logo on your website.\n\nCan you send me a quote?`;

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
      const response = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: quoteForm.companyName || "Anonymous",
          companyName: quoteForm.companyName || "N/A",
          email: quoteForm.email || "N/A",
          whatsapp: quoteForm.whatsapp || "N/A",
          country: quoteForm.country || "N/A",
          productType: selectedProduct.id,
          quantity: quoteForm.quantity || "N/A",
          printingMethod: selectedPrintArea.name,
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
    const product = getProductById(productId);
    return product ? (isZh ? product.nameZh : product.name) : productId;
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
    const area = selectedProduct.printAreas.find((item) => item.id === placement);
    return area ? (isZh ? area.nameZh : area.name) : placement;
  };

  const garmentImage = selectedPrintArea.view === "front"
    ? selectedProduct.frontImage
    : selectedProduct.backImage;
  const modelImage = selectedProduct.modelImages[selectedModelGender][selectedPrintArea.view];
  const modelPrintBounds = {
    ...selectedPrintArea.bounds,
    top: selectedPrintArea.id === "upper_back" ? 38 : 40,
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
            : (isZh ? "为团队预览专属定制服装" : "Preview Your Custom Teamwear")
          }
        </h1>
        <p className="text-gray-500 text-lg max-w-xl mx-auto">
          {uploadedLogo
            ? (isZh ? "查看效果，然后获取免费报价或直接咨询" : "Preview your design, then get a free quote or chat with us")
            : (isZh ? "上传您的Logo，立即查看效果图，专业团队支持" : "Upload your logo & see it instantly. Expert support included.")
          }
        </p>
      </section>

      {/* Main Content - Preview and conversion controls */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 pb-16">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Left Side - Visual Preview */}
          <div className="order-1 lg:col-span-2">
            <div className="sticky top-24">
              <div className="grid gap-4 lg:grid-cols-2">
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-sm font-semibold">{isZh ? "成衣效果" : "Garment preview"}</p>
                    <span className="text-xs text-gray-400">
                      {selectedPrintArea.view === "front" ? (isZh ? "正面" : "Front") : (isZh ? "背面" : "Back")}
                    </span>
                  </div>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-gray-200 bg-[#F7F7F5]">
                    <img
                      src={garmentImage}
                      alt={`${getProductName(selectedProduct.id)} ${selectedPrintArea.view}`}
                      className="absolute inset-0 h-full w-full object-contain"
                    />
                    <div
                      className="absolute pointer-events-none border-2 border-dashed border-white shadow-[0_0_0_1px_rgba(0,0,0,0.4)]"
                      style={{
                        left: `${selectedPrintArea.bounds.left}%`,
                        top: `${selectedPrintArea.bounds.top}%`,
                        width: `${selectedPrintArea.bounds.width}%`,
                        height: `${selectedPrintArea.bounds.height}%`,
                      }}
                    >
                      {uploadedLogo && (
                        <img src={uploadedLogo} alt="Your Logo" className="h-full w-full object-contain p-1" />
                      )}
                    </div>
                    <div className="absolute left-3 top-3 rounded-full bg-black px-3 py-1.5 text-xs font-semibold text-white">
                      {getPlacementName(selectedPrintArea.id)}
                    </div>
                  </div>
                </div>

                <div className="desktop-model-preview">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <p className="text-sm font-semibold">{isZh ? "模特上身" : "On-model preview"}</p>
                    <div className="flex rounded-lg bg-gray-100 p-1" aria-label={isZh ? "选择模特" : "Choose model"}>
                      {(["male", "female"] as ModelGender[]).map((gender) => (
                        <button
                          key={gender}
                          type="button"
                          onClick={() => setSelectedModelGender(gender)}
                          className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                            selectedModelGender === gender ? "bg-white text-black shadow-sm" : "text-gray-500"
                          }`}
                        >
                          {gender === "male" ? (isZh ? "男模" : "Male") : (isZh ? "女模" : "Female")}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-gray-200 bg-[#F7F7F5]">
                    <img
                      src={modelImage}
                      alt={`${getProductName(selectedProduct.id)} ${selectedModelGender} model`}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div
                      className="absolute pointer-events-none border-2 border-dashed border-white shadow-[0_0_0_1px_rgba(0,0,0,0.4)]"
                      style={{
                        left: `${modelPrintBounds.left}%`,
                        top: `${modelPrintBounds.top}%`,
                        width: `${modelPrintBounds.width}%`,
                        height: `${modelPrintBounds.height}%`,
                      }}
                    >
                      {uploadedLogo && (
                        <img src={uploadedLogo} alt="" className="h-full w-full object-contain p-1" />
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5">
                <p className="mb-3 text-sm font-medium">{isZh ? "Logo 位置" : "Logo placement"}</p>
                <div className="grid grid-cols-3 gap-2">
                  {selectedProduct.printAreas.map((area) => (
                    <button
                      key={area.id}
                      type="button"
                      onClick={() => setSelectedPrintArea(area)}
                      className={`min-h-11 rounded-lg px-3 py-2 text-sm font-medium transition-all ${
                        selectedPrintArea.id === area.id
                          ? "bg-black text-white"
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      {isZh ? area.nameZh : area.name}
                    </button>
                  ))}
                </div>
                <div className="mt-4 overflow-hidden rounded-xl border border-gray-200 bg-white p-3">
                  <p className="mb-2 text-xs font-medium text-gray-600">
                    {isZh ? "定制位置示例" : "Common placement examples"}
                  </p>
                  <img
                    src="/images/design/custom-placement-guide.png"
                    alt={isZh ? "服装定制位置示例" : "Custom apparel placement examples"}
                    className="h-auto w-full rounded-lg"
                  />
                </div>
                <p className="mt-2 text-xs text-gray-400 lg:hidden">
                  {isZh ? "手机端仅显示成衣效果，模特预览可在电脑端查看。" : "Mobile shows the garment preview only. On-model preview is available on desktop."}
                </p>
              </div>
            </div>
          </div>

          {/* Right Side - Step-by-Step Controls */}
          <div className="order-2 lg:col-span-1">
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
                      <div className="mb-2 flex h-20 w-full items-center justify-center overflow-hidden rounded-lg bg-white">
                        <img
                          src={product.frontImage}
                          alt=""
                          className="h-full w-full object-contain"
                        />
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
                <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-lg bg-white">
                  <img src={garmentImage} alt="" className="h-full w-full object-contain" />
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm">{getProductName(selectedProduct.id)}</p>
                  <p className="text-xs text-gray-500">{getPlacementName(selectedPrintArea.id)}</p>
                  <p className="text-xs text-gray-500">
                    {selectedPrintArea.view === "front" ? (isZh ? "正面" : "Front") : (isZh ? "背面" : "Back")}
                  </p>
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
