"use client";

import React, { Suspense, useEffect, useRef, useState, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { getProductById, PRODUCTS } from "@/lib/products";
import { useCartStore } from "@/lib/store";
import {
  Shirt,
  Upload,
  Type,
  Image as ImageIcon,
  Trash2,
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Move,
  Palette,
  Check,
  ShoppingCart,
  Layers,
  Square,
  Circle,
} from "lucide-react";

// ================================================
// Fabric.js Design Canvas Component
// ================================================
interface FabricCanvasRef {
  addText: (text: string) => void;
  addImage: (url: string) => void;
  removeSelected: () => void;
  clearCanvas: () => void;
  undo: () => void;
  redo: () => void;
  getJson: () => string;
  loadJson: (json: string) => void;
}

declare global {
  interface Window {
    fabric?: {
      Fabric: new (canvas: HTMLCanvasElement) => FabricCanvasRef;
    };
  }
}

function DesignCanvas({
  printArea,
  backgroundColor,
  onChange,
}: {
  printArea: { width: number; height: number };
  backgroundColor: string;
  onChange: (json: string) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fabricRef = useRef<any>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Dynamically import fabric.js v7 on client side
    import("fabric").then((fabricModule) => {
      const { Canvas, IText, FabricImage } = fabricModule as any;

      const canvas = new Canvas(canvasRef.current!, {
        width: printArea.width,
        height: printArea.height,
        backgroundColor: "#ffffff",
        selection: true,
      });

      fabricRef.current = canvas;

      canvas.on("object:modified", () => {
        onChange(JSON.stringify(canvas.toJSON()));
      });

      canvas.on("object:added", () => {
        onChange(JSON.stringify(canvas.toJSON()));
      });

      // Expose methods globally for toolbar
      (window as any).__fabricCanvas = canvas;
    });

    return () => {
      if (fabricRef.current) {
        fabricRef.current.dispose();
      }
    };
  }, [printArea, onChange]);

  // Expose methods to add text/image
  useEffect(() => {
    if (typeof window === "undefined") return;

    (window as any).__addText = (text: string) => {
      if (!fabricRef.current) return;
      import("fabric").then((fabricModule) => {
        const { IText } = fabricModule as any;
        const textObj = new IText(text || "Your Text", {
          left: printArea.width / 2,
          top: printArea.height / 2,
          fontFamily: "Arial",
          fontSize: 24,
          fill: "#000000",
          originX: "center",
          originY: "center",
        });
        fabricRef.current.add(textObj);
        fabricRef.current.setActiveObject(textObj);
      });
    };

    (window as any).__addImage = (dataUrl: string) => {
      if (!fabricRef.current) return;
      import("fabric").then((fabricModule) => {
        const { FabricImage } = fabricModule as any;
        FabricImage.fromURL(dataUrl).then((img: any) => {
          const scale = Math.min(
            (printArea.width * 0.6) / (img.width || 1),
            (printArea.height * 0.6) / (img.height || 1)
          );
          img.scale(scale);
          img.set({
            left: printArea.width / 2,
            top: printArea.height / 2,
            originX: "center",
            originY: "center",
          });
          fabricRef.current.add(img);
          fabricRef.current.setActiveObject(img);
        });
      });
    };

    (window as any).__deleteSelected = () => {
      if (!fabricRef.current) return;
      const active = fabricRef.current.getActiveObjects();
      active.forEach((obj: any) => fabricRef.current.remove(obj));
      fabricRef.current.discardActiveObject();
    };

    return () => {
      delete (window as any).__fabricCanvas;
      delete (window as any).__addText;
      delete (window as any).__addImage;
      delete (window as any).__deleteSelected;
    };
  }, [printArea]);

  return (
    <div className="relative">
      <canvas ref={canvasRef} />
    </div>
  );
}

// ================================================
// Design Studio Page
// ================================================
function DesignStudioContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const productId = searchParams.get("product") || PRODUCTS[0].id;
  const product = getProductById(productId) || PRODUCTS[0];
  const { addItem } = useCartStore();

  const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);
  const [selectedPrintArea, setSelectedPrintArea] = useState(product.printAreas[0]);
  const [designJson, setDesignJson] = useState("");
  const [uploadedLogo, setUploadedLogo] = useState<string | null>(null);
  const [activeTool, setActiveTool] = useState<"select" | "text" | "image">("select");
  const [textColor, setTextColor] = useState("#000000");

  const handleFileUpload = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (ev) => {
        const dataUrl = ev.target?.result as string;
        setUploadedLogo(dataUrl);
        if (typeof window !== "undefined" && (window as any).__addImage) {
          (window as any).__addImage(dataUrl);
        }
      };
      reader.readAsDataURL(file);
    },
    []
  );

  const handleAddText = useCallback(() => {
    if (typeof window !== "undefined" && (window as any).__addText) {
      (window as any).__addText("Your Text");
    }
  }, []);

  const handleDelete = useCallback(() => {
    if (typeof window !== "undefined" && (window as any).__deleteSelected) {
      (window as any).__deleteSelected();
    }
  }, []);

  const handleAddToCart = useCallback(() => {
    addItem({
      productId: product.id,
      variantId: selectedVariant.id,
      size: selectedVariant.sizes[2]?.name || "M",
      quantity: 1,
      unitPrice: product.basePrice + (selectedVariant.sizes[2]?.priceModifier || 0),
      design: {
        printAreaId: selectedPrintArea.id,
        designJson,
        previewUrl: uploadedLogo || "",
      },
    });
    router.push("/cart");
  }, [addItem, product, selectedVariant, selectedPrintArea, designJson, uploadedLogo, router]);

  return (
    <div className="min-h-screen bg-zebra-gray-50 flex flex-col">
      {/* Top Bar */}
      <header className="bg-white border-b border-zebra-gray-200 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={() => router.back()} className="text-sm text-zebra-gray-500 hover:text-zebra-black">
            ← Back
          </button>
          <div className="h-6 w-px bg-zebra-gray-200" />
          <span className="font-semibold">{product.name}</span>
          <span className="text-sm text-zebra-gray-400">
            · {selectedVariant.colorName} · {selectedPrintArea.name}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" onClick={handleDelete}>
            <Trash2 className="w-4 h-4 mr-1" />
            Delete
          </Button>
          <Button variant="secondary" size="sm" onClick={handleAddToCart}>
            <ShoppingCart className="w-4 h-4 mr-1" />
            Add to Cart
          </Button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Toolbar */}
        <aside className="w-16 bg-white border-r border-zebra-gray-200 flex flex-col items-center py-4 gap-2">
          {[
            { id: "select", icon: Move, label: "Select" },
            { id: "text", icon: Type, label: "Add Text" },
            { id: "image", icon: ImageIcon, label: "Add Image" },
          ].map((tool) => (
            <button
              key={tool.id}
              onClick={() => {
                setActiveTool(tool.id as any);
                if (tool.id === "text") handleAddText();
              }}
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                activeTool === tool.id
                  ? "bg-zebra-yellow text-zebra-black"
                  : "hover:bg-zebra-gray-100 text-zebra-gray-500"
              }`}
              title={tool.label}
            >
              <tool.icon className="w-5 h-5" />
            </button>
          ))}

          <div className="h-px w-8 bg-zebra-gray-200 my-2" />

          {/* Color Picker */}
          <button className="w-10 h-10 rounded-xl border-2 border-zebra-gray-200 flex items-center justify-center relative">
            <Palette className="w-5 h-5" />
            <input
              type="color"
              value={textColor}
              onChange={(e) => setTextColor(e.target.value)}
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
          </button>

          {/* File Upload */}
          <label className="w-10 h-10 rounded-xl border-2 border-dashed border-zebra-gray-200 flex items-center justify-center cursor-pointer hover:border-zebra-yellow transition-colors">
            <Upload className="w-5 h-5 text-zebra-gray-400" />
            <input
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
        </aside>

        {/* Center - Canvas Area */}
        <main className="flex-1 flex items-center justify-center overflow-auto p-8 bg-zebra-gray-100">
          <div className="relative">
            {/* Product Shirt Display */}
            <div
              className="relative w-[400px] h-[500px] rounded-3xl overflow-hidden shadow-xl"
              style={{ background: selectedVariant.color }}
            >
              {/* Shirt placeholder */}
              <div className="absolute inset-0 flex items-center justify-center opacity-20">
                <Shirt className="w-48 h-48" />
              </div>

              {/* Print Area Overlay */}
              <div
                className="absolute border-2 border-dashed border-zebra-yellow/50 bg-white/80 backdrop-blur-sm"
                style={{
                  width: `${selectedPrintArea.width}%`,
                  height: `${selectedPrintArea.height}%`,
                  left: `${selectedPrintArea.position.x}%`,
                  top: `${selectedPrintArea.position.y}%`,
                  transform: "translate(-50%, -50%)",
                }}
              >
                <DesignCanvas
                  printArea={{
                    width: selectedPrintArea.width * 4,
                    height: selectedPrintArea.height * 4,
                  }}
                  backgroundColor="#ffffff"
                  onChange={setDesignJson}
                />
              </div>

              {/* Print Area Label */}
              <div className="absolute top-2 right-2 bg-zebra-yellow text-zebra-black text-xs font-bold px-2 py-1 rounded-full">
                {selectedPrintArea.name}
              </div>
            </div>

            {/* Canvas Controls */}
            <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 flex gap-2 bg-white rounded-full px-4 py-2 shadow-lg border border-zebra-gray-100">
              <button className="p-2 rounded-full hover:bg-zebra-gray-100 transition-colors">
                <ZoomOut className="w-4 h-4" />
              </button>
              <button className="p-2 rounded-full hover:bg-zebra-gray-100 transition-colors">
                <ZoomIn className="w-4 h-4" />
              </button>
              <div className="h-6 w-px bg-zebra-gray-200 mx-1" />
              <button className="p-2 rounded-full hover:bg-zebra-gray-100 transition-colors">
                <RotateCcw className="w-4 h-4" />
              </button>
              <button className="p-2 rounded-full hover:bg-zebra-gray-100 transition-colors">
                <Layers className="w-4 h-4" />
              </button>
            </div>
          </div>
        </main>

        {/* Right Panel - Options */}
        <aside className="w-64 bg-white border-l border-zebra-gray-200 overflow-y-auto">
          <div className="p-4 space-y-6">
            {/* Print Area Selector */}
            <div>
              <h3 className="text-sm font-semibold mb-3">Print Area</h3>
              <div className="space-y-2">
                {product.printAreas.map((area) => (
                  <button
                    key={area.id}
                    onClick={() => setSelectedPrintArea(area)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                      area.id === selectedPrintArea.id
                        ? "bg-zebra-yellow text-zebra-black font-medium"
                        : "hover:bg-zebra-gray-50"
                    }`}
                  >
                    {area.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selector */}
            <div>
              <h3 className="text-sm font-semibold mb-3">Product Color</h3>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVariant(v)}
                    className={`w-10 h-10 rounded-full border-2 transition-all ${
                      v.id === selectedVariant.id
                        ? "border-zebra-yellow ring-2 ring-zebra-yellow ring-offset-1"
                        : "border-zebra-gray-200 hover:scale-110"
                    }`}
                    style={{ background: v.color }}
                    title={v.colorName}
                  />
                ))}
              </div>
              <p className="text-xs text-zebra-gray-400 mt-2">
                {selectedVariant.colorName}
              </p>
            </div>

            {/* Uploaded Logo */}
            {uploadedLogo && (
              <div>
                <h3 className="text-sm font-semibold mb-3">Your Logo</h3>
                <div className="relative aspect-square bg-zebra-gray-50 rounded-xl overflow-hidden border border-zebra-gray-100">
                  <img
                    src={uploadedLogo}
                    alt="Uploaded logo"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            )}

            {/* Text Tools */}
            <div>
              <h3 className="text-sm font-semibold mb-3">Quick Add</h3>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { icon: Type, label: "Text" },
                  { icon: ImageIcon, label: "Image" },
                  { icon: Square, label: "Shape" },
                  { icon: Circle, label: "Circle" },
                ].map((item) => (
                  <button
                    key={item.label}
                    onClick={() => {
                      if (item.label === "Text") handleAddText();
                    }}
                    className="flex flex-col items-center gap-1 p-3 rounded-xl border border-zebra-gray-100 hover:border-zebra-yellow hover:bg-zebra-yellow/5 transition-colors"
                  >
                    <item.icon className="w-5 h-5 text-zebra-gray-600" />
                    <span className="text-xs">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Design Saved */}
            <div className="bg-green-50 border border-green-200 rounded-xl p-3">
              <div className="flex items-center gap-2 text-green-700 text-sm">
                <Check className="w-4 h-4" />
                Design auto-saved
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

// Wrap in Suspense for useSearchParams
export default function DesignStudioPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-zebra-gray-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-zebra-yellow border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-zebra-gray-500">Loading Design Studio...</p>
        </div>
      </div>
    }>
      <DesignStudioContent />
    </Suspense>
  );
}
