"use client";

import Image from "next/image";
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface StyleSuggestion {
  id: string;
  title: string;
  description: string;
  items: string[];
  image: string;
}

interface OutfitVibeProps {
  productId: string;
  vibes: StyleSuggestion[];
}

export function OutfitVibe({ productId, vibes }: OutfitVibeProps) {
  const [activeVibe, setActiveVibe] = useState(0);

  const handlePrev = () => {
    setActiveVibe((prev) => (prev === 0 ? vibes.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveVibe((prev) => (prev === vibes.length - 1 ? 0 : prev + 1));
  };

  if (!vibes || vibes.length === 0) return null;

  const currentVibe = vibes[activeVibe];

  return (
    <div className="bg-zebra-gray-50 rounded-3xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold mb-1">穿搭氛围感</h3>
          <p className="text-sm text-zebra-gray-500">Find your style inspiration</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handlePrev}
            className="w-8 h-8 rounded-full bg-white hover:bg-zebra-gray-100 flex items-center justify-center transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={handleNext}
            className="w-8 h-8 rounded-full bg-white hover:bg-zebra-gray-100 flex items-center justify-center transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Vibe Image */}
        <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
          {currentVibe.image && (
            <Image
              src={currentVibe.image}
              alt={currentVibe.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-zebra-black/60 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <h4 className="text-white text-xl font-semibold mb-1">{currentVibe.title}</h4>
            <p className="text-white/80 text-sm">{currentVibe.description}</p>
          </div>
        </div>

        {/* Vibe Details */}
        <div className="flex flex-col justify-center">
          <div className="space-y-4">
            <div>
              <span className="text-xs uppercase tracking-wide text-zebra-gray-400 font-medium">
                Style Vibe {activeVibe + 1} of {vibes.length}
              </span>
            </div>
            
            <h4 className="text-2xl font-bold">{currentVibe.title}</h4>
            <p className="text-zebra-gray-600">{currentVibe.description}</p>
            
            <div>
              <span className="text-sm font-semibold mb-2 block">Perfect with:</span>
              <ul className="space-y-2">
                {currentVibe.items.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-zebra-gray-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-zebra-yellow" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <button className="w-full mt-4 py-3 bg-zebra-black text-white rounded-xl font-medium hover:bg-zebra-black/90 transition-colors">
              Shop This Look
            </button>
          </div>
        </div>
      </div>

      {/* Vibe Selector Dots */}
      <div className="flex justify-center gap-2 mt-6">
        {vibes.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActiveVibe(idx)}
            className={`w-2 h-2 rounded-full transition-all ${
              idx === activeVibe 
                ? "bg-zebra-yellow w-6" 
                : "bg-zebra-gray-300 hover:bg-zebra-gray-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

interface ProductStyleTagsProps {
  tags: string[];
}

export function ProductStyleTags({ tags }: ProductStyleTagsProps) {
  const styleKeywords = ["街头", "休闲", "运动", "通勤", "约会", "派对", "日常", "度假"];
  
  const matchedTags = tags.filter(tag => 
    styleKeywords.some(keyword => keyword.includes(tag) || tag.includes(keyword))
  );

  if (matchedTags.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {matchedTags.map((tag, idx) => (
        <span 
          key={idx}
          className="px-3 py-1.5 bg-zebra-gray-50 text-zebra-gray-600 text-sm rounded-full border border-zebra-gray-100"
        >
          #{tag}
        </span>
      ))}
    </div>
  );
}