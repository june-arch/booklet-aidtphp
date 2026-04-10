import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "AIDTPHP | AI Agent untuk Kabupaten Sarolangun",
  description: "Transformasikan pemerintahan lokal dengan AI Agent canggih. Solusi cerdas untuk Kabupaten Sarolangun dengan teknologi Transformers-style yang mutakhir.",
  keywords: ["AI Agent", "Sarolangun", "Jambi", "Digital Government", "Artificial Intelligence", "Smart City"],
  authors: [{ name: "AIDTPHP Team" }],
  openGraph: {
    title: "AIDTPHP | AI Agent untuk Kabupaten Sarolangun",
    description: "Transformasikan pemerintahan lokal dengan AI Agent canggih",
    type: "website",
    images: [
      {
        url: "/Sarolangun.png",
        width: 1200,
        height: 630,
        alt: "AIDTPHP Logo",
      },
    ],
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${outfit.variable} h-full scroll-smooth`}>
      <body className="h-full antialiased bg-[#0a0a0a] text-[#fafafa] font-outfit">{children}</body>
    </html>
  );
}
