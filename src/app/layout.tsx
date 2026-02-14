import type { Metadata } from "next";
import { Fredoka, Quicksand } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Lovify - Create Cinematic Love Stories",
  description: "Transform your photos and messages into stunning AI-powered Valentine's videos with your favorite music.",
  icons: {
    icon: '/icon.svg',
  },
};

import SiteLoader from '@/components/SiteLoader';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${fredoka.variable} ${quicksand.variable} font-quicksand antialiased bg-[#4A0E1C]`}
      >
        <SiteLoader />
        {children}
      </body>
    </html>
  );
}
