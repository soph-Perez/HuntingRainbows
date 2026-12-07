import type { Metadata } from "next";
import { DM_Mono, Grandstander, Nunito } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import NavBar from "@/components/NavBar";
import Sidebar from "@/components/Sidebar";
import SiteFooter from "@/components/SiteFooter";
import { Suspense } from "react";

const display = Grandstander({
  subsets: ["latin"],
  variable: "--font-grandstander",
});
const body = Nunito({ subsets: ["latin"], variable: "--font-nunito" });
const mono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
});

export const metadata: Metadata = {
  title: {
    default: "Hunting Rainbows",
    template: "%s — Hunting Rainbows",
  },
  description: "A platform that displays mystical creatures up for ransom",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <body className="min-h-screen">
        <div className="scallop-edge" aria-hidden />
        <div className="mx-auto max-w-7xl px-3 py-6 sm:px-6">
          <div className="space-y-4 rounded-3xl border border-petal bg-white p-4 shadow-sm sm:p-6">
            <SiteHeader />
            <Suspense fallback={<div className="h-12" />}>
              <NavBar />
            </Suspense>

            <div className="grid gap-4 md:grid-cols-[200px_1fr]">
              <Suspense fallback={<div />}>
                <Sidebar />
              </Suspense>
              <main className="min-w-0">{children}</main>
            </div>

            <SiteFooter />
          </div>
        </div>
        <div className="scallop-edge rotate-180" aria-hidden />
      </body>
    </html>
  );
}
