import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { company } from "@/data/company";

// ============================================================
// 🎯 SEO METADATA — EDIT THESE FOR YOUR COMPANY
// ============================================================
export const metadata: Metadata = {
  title: {
    default: `${company.name} | Premium Real Estate & Global Investments`,
    template: `%s | ${company.shortName}`,
  },
  description: company.description,
  keywords: [
    "real estate Nigeria",
    "property for sale Lagos",
    "investment properties",
    "Osekpolo Global Investment",
    "luxury homes Lagos",
    "affordable housing Nigeria",
    "real estate investment",
    "property development Lagos",
  ],
  authors: [{ name: company.name }],
  creator: company.name,
  publisher: company.name,
  metadataBase: new URL("https://www.osekpologlobal.com"), // ← CHANGE TO YOUR DOMAIN
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "https://www.osekpologlobal.com",        // ← CHANGE TO YOUR DOMAIN
    siteName: company.name,
    title: `${company.name} | Premium Real Estate & Global Investments`,
    description: company.description,
    images: [
      {
        url: "/og-image.jpg",   // ← Add this image to /public/og-image.jpg
        width: 1200,
        height: 630,
        alt: company.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: company.name,
    description: company.description,
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="font-body antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
