import type { Metadata } from "next";
import { Lato } from "next/font/google";
import { brand } from "@/config/brand";
import "./globals.css";

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  display: "swap",
  preload: true,
  weight: ["400", "700", "900"],
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  title: {
    default: `${brand.name} | ${brand.tagline}`,
    template: `%s | ${brand.name}`,
  },
  description: brand.description,
  applicationName: brand.name,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${lato.variable} h-full`}>
      <body className={`${lato.className} flex min-h-full flex-col antialiased`}>
        {children}
      </body>
    </html>
  );
}
