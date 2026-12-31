import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "SmartHub — Everything You Need, All in One Place.",
    template: "%s | SmartHub",
  },
  description:
    "Bilingual (Bangla & English) all-in-one online tools platform for Bangladesh and global users: PDF, Image, Generators, Calculators, Finance, Education, Utilities & Dev Tools.",
  keywords: [
    "SmartHub",
    "online tools",
    "Bangla tools",
    "PDF tools",
    "image compressor",
    "BMI calculator",
    "BDT currency converter",
    "JSON formatter",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}