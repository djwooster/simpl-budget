import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { BottomNav } from "@/components/BottomNav";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "simpl. — your money, simply",
  description: "A warm, friendly banking dashboard",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geist.variable} antialiased`}
        style={{ background: "#E8E4DC" }}
      >
        {/* Phone shell on desktop */}
        <div className="min-h-screen flex items-start justify-center md:pt-8 md:pb-8">
          <div
            className="relative w-full max-w-sm min-h-screen md:min-h-0 md:rounded-[2.5rem] md:overflow-hidden md:shadow-2xl bg-[#FAF8F3]"
            style={{ minHeight: "100svh" }}
          >
            {children}
            <BottomNav />
          </div>
        </div>
      </body>
    </html>
  );
}
