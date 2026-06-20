import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "@/components/ui/toaster";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { LanguageProvider } from "@/lib/i18n/LanguageProvider";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
});

export const metadata: Metadata = {
  title: "ZebraCustomClo - Custom Clothing, Your Design",
  description:
    "Design and order custom clothing with your logo. Premium quality POD products with fast global shipping.",
  keywords: ["custom clothing", "POD", "print on demand", "定制服装"],
  icons: {
    icon: "/logo/cutline-icon-final.png",
  },
  openGraph: {
    title: "ZebraCustomClo - Custom Clothing, Your Design",
    description: "Design and order custom clothing with your logo.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={`${inter.variable} ${plusJakarta.variable} font-sans`}>
          <LanguageProvider>
            {children}
            <Toaster />
            <WhatsAppFloat />
          </LanguageProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
