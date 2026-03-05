import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "QuoteSnap – AI Service Quote Generator",
  description: "Generate professional service quotes in 10 seconds. Perfect for cleaning, pressure washing, lawn care and other home service businesses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} font-sans antialiased text-slate-900 bg-white`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
