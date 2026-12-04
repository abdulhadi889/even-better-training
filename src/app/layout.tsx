import type { Metadata } from "next";
import { Figtree, Sora } from "next/font/google";
import { brand } from "@/config/brand";
import { GsapProvider } from "@/components/motion/gsap-provider";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: `${brand.name} | ${brand.tagline}`,
    template: `%s | ${brand.name}`,
  },
  description: brand.description,
  applicationName: brand.name,
  icons: {
    icon: "/logos/even-better-mark.svg",
    apple: "/logos/even-better-mark.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${sora.variable} ${figtree.variable} dark h-full`}>
      <body className={`${figtree.className} flex min-h-full flex-col antialiased`}>
        <GsapProvider>{children}</GsapProvider>
      </body>
    </html>
  );
}
