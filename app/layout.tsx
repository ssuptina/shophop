import type { Metadata } from "next";
import { Cinzel, Inter, Playfair_Display } from "next/font/google";
import GoBackButton from "./components/GoBackButton";
import AppHeader from "./components/AppHeader";
import LandingFooter from "./components/LandingFooter";
import RouteHistoryTracker from "./components/RouteHistoryTracker";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: "SHOPHOP",
  description: "Discover curated vintage finds near you.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfairDisplay.variable} ${cinzel.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F7F6F3] text-[#1A1A1A]">
        <RouteHistoryTracker />
        <AppHeader />
        <div className="flex-1">
          {children}
          <div className="max-w-350 mx-auto px-5 pb-10 pt-2">
            <GoBackButton className="inline-flex items-center gap-2 border border-[#1E2B7A]/35 text-[#1E2B7A] px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wide hover:bg-[#1E2B7A] hover:text-white transition-colors" />
          </div>
        </div>

        <LandingFooter />
      </body>
    </html>
  );
}
