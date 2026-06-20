"use client";

import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  variant?: "black" | "white";
  showText?: boolean;
  className?: string;
}

export function Logo({ variant = "black", showText = true, className = "" }: LogoProps) {
  const src = variant === "white" ? "/logo/logo-white.svg" : "/logo/logo-black.svg";
  const iconSrc = "/logo/favicon.svg";

  return (
    <Link href="/" className={`flex items-center gap-3 ${className}`}>
      {/* Z Icon */}
      <Image
        src={iconSrc}
        alt="ZebraCustom"
        width={32}
        height={32}
        className="w-8 h-8"
        priority
      />
      {/* Full Logo (desktop) */}
      {showText && (
        <Image
          src={src}
          alt="ZebraCustom"
          width={160}
          height={48}
          className="hidden md:block h-8 w-auto"
          priority
        />
      )}
    </Link>
  );
}
