"use client";

import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  variant?: "black" | "white";
  showText?: boolean;
  className?: string;
}

export function Logo({ variant = "black", showText = true, className = "" }: LogoProps) {
  const tone = variant === "white" ? "invert" : "";

  return (
    <Link href="/" aria-label="Zebra Custom Clothing home" className={`inline-flex items-center ${className}`}>
      {showText ? (
        <>
          <Image
            src="/logo/cutline-horizontal-final.png"
            alt="Zebra Custom Clothing"
            width={1382}
            height={446}
            className={`hidden h-11 w-auto md:block ${tone}`}
            priority
          />
          <Image
            src="/logo/cutline-icon-final.png"
            alt=""
            width={512}
            height={512}
            className={`h-8 w-8 md:hidden ${tone}`}
            priority
          />
        </>
      ) : (
        <Image
          src="/logo/cutline-icon-final.png"
          alt="Zebra Custom Clothing"
          width={512}
          height={512}
          className={`h-8 w-8 ${tone}`}
          priority
        />
      )}
    </Link>
  );
}
