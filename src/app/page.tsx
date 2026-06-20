"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import {
  MessageCircle,
  ChevronRight,
  ChevronLeft,
  Clock,
  Truck,
  Shield,
  Package,
  ArrowRight,
  Award,
  ZoomIn,
} from "lucide-react";
import { useState, useEffect } from "react";

export default function HomePage() {
  const { locale } = useLanguage();
  const isZh = locale === "zh";

  const [activeSlide, setActiveSlide] = useState(0);

  // ─── Section 5: Factory carousel — 5 clean slides ───
  const factorySlides = [
    { img: "/images/homepage/布匹生成过程.jpg", label: isZh ? "布匹生产" : "Fabric Sourcing" },
    { img: "/images/homepage/绞画工艺展示.jpg", label: isZh ? "数码直喷 / 丝网印刷" : "DTG / Screen Print" },
    { img: "/images/homepage/刺绣工艺展示.jpg", label: isZh ? "高密刺绣" : "High-Density Embroidery" },
    { img: "/images/homepage/严格质检.jpg", label: isZh ? "严格质检" : "Strict QC" },
    { img: "/images/homepage/打包过程.jpg", label: isZh ? "成品包装" : "Final Packaging" },
    { img: "/images/homepage/团队展示图.jpg", label: isZh ? "专业团队" : "Our Team" },
  ];

  const nextSlide = () => setActiveSlide((p) => (p + 1) % factorySlides.length);
  const prevSlide = () => setActiveSlide((p) => (p - 1 + factorySlides.length) % factorySlides.length);

  useEffect(() => {
    const t = setInterval(() => nextSlide(), 5000);
    return () => clearInterval(t);
  }, [activeSlide]);

  return (
    <div className="min-h-screen bg-white font-sans antialiased text-[#1D1D1F]">

      {/* ========== NAV ========== */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100/50">
        <div className="max-w-[1280px] mx-auto px-6 h-14 flex items-center justify-between">
          <Logo variant="black" className="h-5 md:h-6" />
          <div className="hidden md:flex items-center gap-8">
            <a href="#products" className="text-xs text-gray-500 hover:text-[#1D1D1F] transition-colors tracking-wider uppercase font-medium">
              {isZh ? "产品" : "Products"}
            </a>
            <a href="#craftsmanship" className="text-xs text-gray-500 hover:text-[#1D1D1F] transition-colors tracking-wider uppercase font-medium">
              {isZh ? "工艺" : "Craftsmanship"}
            </a>
            <a href="#delivery" className="text-xs text-gray-500 hover:text-[#1D1D1F] transition-colors tracking-wider uppercase font-medium">
              {isZh ? "交付" : "Delivery"}
            </a>
            <a href="#facility" className="text-xs text-gray-500 hover:text-[#1D1D1F] transition-colors tracking-wider uppercase font-medium">
              {isZh ? "工厂" : "Factory"}
            </a>
          </div>
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <Link href="/design">
              <Button size="sm" className="bg-black text-white hover:bg-gray-800 h-8 px-3 sm:px-5 text-xs tracking-wide rounded-lg font-medium whitespace-nowrap">
                {isZh ? "开始设计" : "Start Design"}
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* ============================================================
          SECTION 1: HERO — Full-Width Cinematic
          ============================================================ */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0D0D0D]">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/homepage/首页最顶端.jpg"
            alt="Premium Custom Apparel"
            fill
            className="object-cover object-center"
            priority
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/70" />
        </div>

        <div className="relative z-10 text-center text-white px-6 w-full max-w-[896px]">
          <p className="text-xs tracking-[0.4em] uppercase mb-5 text-gray-400 font-light">
            {isZh ? "专业团队服装定制品牌" : "Bespoke Corporate Apparel Studio"}
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-tight md:leading-[0.92] mb-6">
            {isZh ? "让团队穿出专业感" : "Dressed For Success"}
          </h1>
          <p className="text-lg md:text-xl text-gray-300 leading-relaxed mb-10 max-w-[600px] mx-auto font-light">
            {isZh
              ? "高端 Polo 衫、T恤、卫衣定制，从设计到交付最快 7 天"
              : "Premium polo, t-shirt & hoodie customization. From design to delivery in as fast as 7 days."}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/design">
              <button className="bg-white text-black hover:bg-gray-200 h-12 px-10 text-sm tracking-widest uppercase rounded-lg transition-all font-semibold whitespace-nowrap">
                {isZh ? "开始设计" : "Start Designing"}
              </button>
            </Link>
            <Link href="/get-quote">
              <button className="border border-white/30 text-white hover:bg-white hover:text-black h-12 px-10 text-sm tracking-widest uppercase rounded-lg transition-all whitespace-nowrap">
                {isZh ? "获取报价" : "Get a Quote"}
              </button>
            </Link>
          </div>
          <div className="mt-14 pt-8 border-t border-white/10 grid grid-cols-2 sm:flex items-center justify-center gap-6 sm:gap-10 md:gap-16">
            {[
              { num: "500+", label: isZh ? "企业客户" : "Clients" },
              { num: "10+", label: isZh ? "年经验" : "Years" },
              { num: "7天", label: isZh ? "快速交付" : "Turnaround" },
              { num: "10件", label: isZh ? "最低起订" : "MOQ" },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <p className="text-2xl md:text-3xl font-semibold tracking-tight whitespace-nowrap">{item.num}</p>
                <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest whitespace-nowrap">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 2: PRODUCT CATALOG — 3-Column Flex Grid
          Col 1: 订製 T恤  → T恤定制 (Asian male, white tee)
          Col 2: 订製 Polo衫 → POLO衫定制 (Female, navy polo)
          Col 3: 订製 连帽衫 → 卫衣定制 (Male, black hoodie)
          ============================================================ */}
      <section id="products" className="py-24 md:py-32 px-6 bg-white">
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center mb-14 md:mb-20">
            <p className="text-xs tracking-[0.4em] uppercase text-gray-400 mb-3 font-light">
              {isZh ? "精选空白服装" : "The Custom Blanks"}
            </p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#1D1D1F]">
              {isZh ? "您的画布，由您定义" : "Your Canvas, Your Way"}
            </h2>
          </div>

          {/* 3-column horizontal flex-grid */}
          <div className="flex flex-col md:flex-row gap-6 md:gap-8">
            {[
              {
                img: "/images/homepage/T恤定制.jpg",
                title: isZh ? "订製 T恤" : "Custom T-Shirts",
                desc: isZh ? "亚洲男模白色T恤，经典圆领适合日常与企业活动" : "Asian male model in white tee — classic crew neck for daily & corporate wear",
                href: "/design?product=tshirt",
              },
              {
                img: "/images/homepage/POLO衫定制.jpg",
                title: isZh ? "订製 Polo衫" : "Custom Polo Shirts",
                desc: isZh ? "女模海军蓝Polo，珠地网眼面料商务首选" : "Female model in navy polo — pique cotton, the professional's choice",
                href: "/design?product=polo",
              },
              {
                img: "/images/homepage/卫衣定制.jpg",
                title: isZh ? "订製 连帽衫" : "Custom Hoodies",
                desc: isZh ? "男模黑色卫衣，重磅抓绒街头与休闲风格" : "Male model in black hoodie — heavyweight fleece for street & casual",
                href: "/design?product=hoodie",
              },
            ].map((item, i) => (
              <Link key={i} href={item.href} className="group flex-1">
                <div className="aspect-[3/4] relative overflow-hidden bg-gray-50">
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/50 via-black/20 to-transparent">
                    <p className="text-white text-base md:text-lg font-semibold tracking-wide whitespace-nowrap">{item.title}</p>
                    <p className="text-white/70 text-xs mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 3: CRAFTSMANSHIP — Macro Tiles + Technical Text
          ============================================================ */}
      <section id="craftsmanship" className="py-24 md:py-32 px-6 bg-[#FAFAFA]">
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center mb-14 md:mb-20">
            <p className="text-xs tracking-[0.4em] uppercase text-gray-400 mb-3 font-light">
              {isZh ? "品质工艺" : "Premium Craftsmanship"}
            </p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#1D1D1F]">
              {isZh ? "不止印花，更是工艺" : "Beyond Printing, It's Craft"}
            </h2>
            <p className="text-gray-400 text-sm md:text-base mt-4 max-w-[600px] mx-auto leading-relaxed">
              {isZh
                ? "从硅胶立体印花到高密刺绣 — 我们用技术说话"
                : "From silicone embossing to high-density embroidery — our techniques speak for themselves."}
            </p>
          </div>

          {/* Macro comparison — main feature */}
          <div className="mb-8 md:mb-12">
            <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden bg-gray-100">
              <Image
                src="/images/homepage/品质工艺对比.jpg"
                alt="3-in-1 Print / Silicone Contrast"
                fill
                className="object-cover"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
                <span className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.3em] uppercase text-gray-300 mb-2 font-light">
                  <ZoomIn className="w-3 h-3" /> {isZh ? "核心对比" : "Core Comparison"}
                </span>
                <h3 className="text-white text-xl md:text-3xl font-semibold tracking-tight">
                  {isZh
                    ? "硅胶 / 丝印 / 烫画 — 三合一工艺对比"
                    : "Silicone / Screen / Heat Transfer — 3-in-1 Comparison"}
                </h3>
              </div>
            </div>
          </div>

          {/* 2x2 Supporting technique tiles */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[
              {
                img: "/images/homepage/高密刺绣.jpg",
                title: isZh ? "高密刺绣" : "High-Density Embroidery",
                tech: isZh ? "灰色 3D 立体纹理，每英寸 12000 针" : "Grey 3D texture, 12,000 stitches per inch",
              },
              {
                img: "/images/homepage/高密刺绣2.jpg",
                title: isZh ? "高密刺绣 2" : "NY Color Patch",
                tech: isZh ? "彩色尼龙贴布绣，层次丰富" : "Color nylon patch with rich layering",
              },
              {
                img: "/images/homepage/烫画工艺.jpg",
                title: isZh ? "烫画工艺" : "Heat Transfer",
                tech: isZh ? "白色 DLTG 文字覆层，精准对位" : "White DLTG text overlay, precision registration",
              },
              {
                img: "/images/homepage/数码直喷工艺.jpg",
                title: isZh ? "数码直喷" : "DTG Printing",
                tech: isZh ? "活力彩虹油墨放大，色彩饱和" : "Vivid rainbow ink zoom, saturated color",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="group relative aspect-square overflow-hidden bg-gray-100 cursor-zoom-in"
              >
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-[1.05] transition-transform duration-700 ease-out"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <p className="text-white text-sm font-semibold whitespace-nowrap">{item.title}</p>
                  <p className="text-white/70 text-[10px] mt-0.5 leading-relaxed">{item.tech}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 4: DELIVERY — Split Section
          LEFT: Text intro  |  RIGHT: 标准化包装 (packaging flat lay)
          ※ REMOVED female model portrait
          ============================================================ */}
      <section id="delivery" className="py-24 md:py-32 px-6 bg-white">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col md:flex-row gap-12 md:gap-20 items-center">
            {/* Text */}
            <div className="flex-1">
              <p className="text-xs tracking-[0.4em] uppercase text-gray-400 mb-3 font-light">
                {isZh ? "交付标准" : "Delivery Standard"}
              </p>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#1D1D1F] mb-5">
                {isZh ? "专业开箱体验" : "Professional Unboxing"}
              </h2>
              <p className="text-gray-500 text-sm md:text-base leading-relaxed mb-8">
                {isZh
                  ? "每个订单均采用标准化包装，确保产品在运输过程中完好无损。精选环保材料，品牌化开箱体验，专为企业礼品和服装线量身定制。"
                  : "Every order is shipped with standardized packaging to ensure product integrity. Eco-friendly materials, branded unboxing experience — tailored for corporate gifting and apparel lines."}
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  { icon: Package, text: isZh ? "环保品牌包装盒" : "Eco-friendly branded boxes" },
                  { icon: Shield, text: isZh ? "防尘袋独立包装" : "Individual dust bag packaging" },
                  { icon: Truck, text: isZh ? "全球物流追踪" : "Global shipment tracking" },
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-gray-500">
                    <item.icon className="w-4 h-4 text-gray-300 shrink-0" strokeWidth={1.5} />
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
              <Link href="/get-quote">
                <button className="bg-black text-white hover:bg-gray-800 h-11 px-8 text-sm tracking-wide rounded-lg transition-colors font-medium whitespace-nowrap">
                  {isZh ? "获取报价" : "Request a Quote"} <ArrowRight className="inline-block w-3.5 h-3.5 ml-1.5" />
                </button>
              </Link>
            </div>

            {/* IMAGE — 标准化包装 (cardboard box, folded shirts, polybag) */}
            <div className="flex-1 relative aspect-[4/3] md:aspect-square overflow-hidden bg-gray-50">
              <Image
                src="/images/homepage/标准化包装.jpg"
                alt={isZh ? "标准化包装" : "Standardized Packaging"}
                fill
                className="object-cover"
                unoptimized
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          SECTION 5: FACTORY TOUR — 5-Slide Clean Carousel
          1. 布匹生产  → 布匹生成过程
          2. 数码直喷   → 绞画工艺展示
          3. 高密刺绣  → 刺绣工艺展示
          4. 严格质检  → 严格质检
          5. 成品包装  → 打包过程
          ============================================================ */}
      <section id="facility" className="py-24 md:py-32 px-6 bg-[#FAFAFA]">
        <div className="max-w-[1280px] mx-auto">
          <div className="text-center mb-14 md:mb-20">
            <p className="text-xs tracking-[0.4em] uppercase text-gray-400 mb-3 font-light">
              {isZh ? "走进工厂" : "Inside The Facility"}
            </p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#1D1D1F]">
              {isZh ? "德国工业级生产线" : "German Engineering Production"}
            </h2>
            <p className="text-gray-400 text-sm md:text-base mt-4 max-w-[600px] mx-auto leading-relaxed">
              {isZh
                ? "从面料到成衣，每一步都精确可控"
                : "From fabric to finished garment — every step is precisely controlled."}
            </p>
          </div>

          <div className="relative">
            {/* Main slide */}
            <div className="relative aspect-[16/9] overflow-hidden bg-gray-100">
              <Image
                src={factorySlides[activeSlide].img}
                alt={factorySlides[activeSlide].label}
                fill
                className="object-cover transition-opacity duration-500"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
                <span className="text-xs text-gray-300 tracking-widest uppercase font-light">
                  {String(activeSlide + 1).padStart(2, "0")} / {String(factorySlides.length).padStart(2, "0")}
                </span>
                <h3 className="text-white text-xl md:text-3xl font-semibold mt-2 tracking-tight">
                  {factorySlides[activeSlide].label}
                </h3>
              </div>
            </div>

            {/* Arrows */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white/10 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center transition-all text-white"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white/10 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center transition-all text-white"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-5">
              {factorySlides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveSlide(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === activeSlide ? "bg-black w-5" : "bg-gray-300 hover:bg-gray-400"
                  }`}
                />
              ))}
            </div>

            {/* Thumbnail strip */}
            <div className={`grid grid-cols-${factorySlides.length} gap-2 mt-5`}>
              {factorySlides.map((slide, i) => (
                <button
                  key={i}
                  onClick={() => setActiveSlide(i)}
                  className={`relative aspect-video overflow-hidden transition-all duration-300 ${
                    i === activeSlide ? "ring-2 ring-black opacity-100" : "opacity-50 hover:opacity-80"
                  }`}
                >
                  <Image src={slide.img} alt={slide.label} fill className="object-cover" unoptimized />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========== FINAL CTA ========== */}
      <section className="py-24 md:py-32 px-6 bg-[#1D1D1F] text-white">
        <div className="max-w-[600px] mx-auto text-center">
          <p className="text-xs tracking-[0.4em] uppercase text-gray-400 mb-3 font-light">
            {isZh ? "立即开始" : "Get Started Today"}
          </p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 whitespace-nowrap">
            {isZh ? "开启您的定制订单" : "Start Your Custom Order"}
          </h2>
          <p className="text-gray-400 mb-8 text-sm leading-relaxed">
            {isZh
              ? "几分钟内获得免费效果图与报价，最快 7 天交付"
              : "Get a free mockup and quote in minutes. Delivery in as fast as 7 days."}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/design">
              <button className="bg-white text-[#1D1D1F] hover:bg-gray-100 h-12 px-10 text-sm tracking-wide rounded-lg transition-colors w-full sm:w-auto font-medium whitespace-nowrap">
                {isZh ? "开始设计" : "Start Designing"}
              </button>
            </Link>
            <a href="https://wa.me/8617720207293" target="_blank" rel="noopener noreferrer">
              <button className="bg-transparent border border-gray-600 text-white hover:bg-white hover:text-[#1D1D1F] h-12 px-10 text-sm tracking-wide rounded-lg transition-colors w-full sm:w-auto whitespace-nowrap">
                <MessageCircle className="inline-block w-4 h-4 mr-2" />
                {isZh ? "WhatsApp 咨询" : "Chat on WhatsApp"}
              </button>
            </a>
          </div>
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer className="py-10 px-6 border-t border-gray-100 bg-white">
        <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row items-center justify-between gap-5">
          <Logo variant="black" className="h-5" />
          <div className="flex items-center gap-6 text-xs text-gray-400">
            <a
              href="https://wa.me/8617720207293"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1D1D1F] transition-colors"
            >
              {isZh ? "WhatsApp 咨询" : "WhatsApp"}
            </a>
            <Link href="/design" className="hover:text-[#1D1D1F] transition-colors">
              {isZh ? "开始设计" : "Design"}
            </Link>
            <Link href="/get-quote" className="hover:text-[#1D1D1F] transition-colors">
              {isZh ? "获取报价" : "Get Quote"}
            </Link>
          </div>
          <p className="text-xs text-gray-400">© 2025 ZebraCustomClo</p>
        </div>
      </footer>
    </div>
  );
}
