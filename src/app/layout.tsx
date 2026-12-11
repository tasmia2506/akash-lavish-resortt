import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Oswald, Raleway } from "next/font/google";
import type { ReactNode } from "react";
import AppBar from "@/components/layout/AppBar";
import Deferred from "@/components/layout/Deferred";
import Footer from "@/components/layout/Footer";
import MotionProvider from "@/components/layout/MotionProvider";
import Navbar from "@/components/layout/Navbar";
import ScrollText from "@/components/layout/ScrollText";
import SmoothScroll from "@/components/layout/SmoothScroll";
import JsonLd from "@/components/seo/JsonLd";
import { resort } from "@/data/resort";
import { resortJsonLd, siteUrl } from "@/lib/seo";
import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});
const text = Raleway({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-text", display: "swap" });

const caps = Oswald({ subsets: ["latin"], weight: ["700"], variable: "--font-caps", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: resort.name,
  applicationName: resort.name,
};

export const viewport: Viewport = { themeColor: "#283618" };

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html suppressHydrationWarning lang="en-IN" className={`${display.variable} ${text.variable} ${caps.variable}`}>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{if(sessionStorage.getItem("alr-welcomed"))document.documentElement.classList.add("welcomed")}catch(e){}',
          }}
        />
        <noscript>
          <style>{".landing{display:none}"}</style>
        </noscript>
        <a href="#main" className="skip btn btn-solid">
          Skip to content
        </a>
        <JsonLd data={resortJsonLd} />
        <MotionProvider>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <AppBar />
          <Deferred />
        </MotionProvider>
        <SmoothScroll />
        <ScrollText />
      </body>
    </html>
  );
}
