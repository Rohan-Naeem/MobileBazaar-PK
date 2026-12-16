import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
export const metadata: Metadata = {
  metadataBase: new URL("https://mobilebazaar-zeta.vercel.app"),
  title: "MobileBazaar PK - Buy & Sell New and Used Mobiles in Pakistan",
  description: "Buy and sell new and used mobile phones across Pakistan. Free ads, PTA status on every listing, prices in PKR.",
  alternates: { canonical: "/" },
  verification: { google: "F35rqbBVg6ENbyYrUl2NkJEeMcFJ85l4w1VI4RaCMEo" },
  openGraph: { title: "MobileBazaar PK", description: "Buy and sell mobiles in Pakistan", type: "website", url: "/", siteName: "MobileBazaar PK" }
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en"><body><Header /><main className="max-w-7xl mx-auto px-4 py-6 min-h-[60vh]">{children}</main><Footer /></body></html>
  );
}
