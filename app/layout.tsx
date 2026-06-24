import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"], // latin-ext covers Turkish: ş ğ ı İ ç ö ü
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Özkaya Jeoloji İnşaat | Toprağı Tanıyan, Geleceği İnşa Eden",
  description:
    "İskenderun, Hatay merkezli jeoloji etüdü, zemin incelemesi ve anahtar teslim inşaat hizmetleri. Jeoloji uzmanlığı ve inşaat deneyimi tek çatı altında.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={inter.variable}>
      <head>
        {/* Preload the heavy 3D model so it streams while the page hydrates */}
        <link
          rel="preload"
          href="/models/scene.gltf"
          as="fetch"
          crossOrigin="anonymous"
        />
      </head>
      <body className="bg-sky text-ink font-sans antialiased">{children}</body>
    </html>
  );
}
