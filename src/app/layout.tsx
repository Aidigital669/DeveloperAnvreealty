import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LuxuryTickerRibbon } from "@/components/home/LuxuryTickerRibbon";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://anvreealty.com"),
  title: {
    default:
      "ANV REEALTY | Integrated Real Estate Development & Investment Company",
    template: "%s | ANV REEALTY",
  },
  description:
    "ANV REEALTY is an integrated real estate development, investment, and asset aggregation enterprise in Pune, Maharashtra. Creating Assets. Unlocking Value. Building Wealth Together.",
  keywords: [
    "ANV REEALTY",
    "Real Estate Development Pune",
    "Real Estate Investment Pune",
    "Asset Aggregation",
    "ANV Investor Corridor",
    "Industrial and Logistics Real Estate Pune",
    "Healthcare Real Estate",
    "Redevelopment Pune",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://anvreealty.com",
    siteName: "ANV REEALTY",
    title:
      "ANV REEALTY | Integrated Real Estate Development & Investment Company",
    description:
      "Developers | Investors | Asset Aggregators | Strategic Real Estate Partners. Creating Assets. Unlocking Value. Building Wealth Together.",
    images: [
      {
        url: "/images/hero-architecture.jpg",
        width: 1600,
        height: 900,
        alt: "ANV REEALTY Architectural Development",
      },
    ],
  },
  alternates: {
    canonical: "https://anvreealty.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-[#F5F2EA] text-[#242824]">
        <SmoothScrollProvider>
          <Navbar />
          <main className="flex-1 w-full overflow-x-clip">{children}</main>
          <Footer />
          <LuxuryTickerRibbon />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
