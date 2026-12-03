import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";
import { SiteFooter, SiteHeader } from "@/components/site/site-chrome";

const figtree = Figtree({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-figtree",
});

export const metadata: Metadata = {
  title: "Honeycomb — The AI quoting team for precision manufacturers",
  description:
    "Quote faster. Win more jobs. Honeycomb is the AI quoting team made for precision manufacturers.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={figtree.variable}>
      <body className={`${figtree.className} bg-[#f7f5f1] text-[#17140f] antialiased`}>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
