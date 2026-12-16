import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { SITE_CONFIG } from "@/config/catalog";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://satukata-three.vercel.app";
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const OG_IMAGE_URL = `${SITE_URL}${BASE_PATH}/og-image.jpg`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.brandTagline}`,
  description:
    "Katalog pilihan desain undangan pernikahan digital elegan, modern, dan responsif. Lihat demo langsung dan pesan mudah via WhatsApp.",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: `${SITE_URL}${BASE_PATH}/`,
    siteName: SITE_CONFIG.brandName,
    title: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.brandTagline}`,
    description:
      "Katalog pilihan desain undangan pernikahan digital elegan, modern, dan responsif. Terima undangan, baru bayar.",
    images: [
      {
        url: OG_IMAGE_URL,
        secureUrl: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: `${SITE_CONFIG.brandName} — Katalog Undangan Pernikahan Digital`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.brandName} — ${SITE_CONFIG.brandTagline}`,
    description:
      "Katalog pilihan desain undangan pernikahan digital elegan, modern, dan responsif. Terima undangan, baru bayar.",
    images: [OG_IMAGE_URL],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} ${playfairDisplay.variable} ${cormorantGaramond.variable}`}
    >
      <body className="min-h-screen font-sans antialiased selection:bg-violet-200 selection:text-slate-900">
        {children}
      </body>
    </html>
  );
}
