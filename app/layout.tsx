import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers/Providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tanya Tentor - Bimbingan Belajar Online Terpercaya",
  description: "Platform bimbingan belajar online terpercaya di Indonesia. Dapatkan bimbingan langsung dari tentor berpengalaman untuk meraih prestasi akademik terbaik.",
  keywords: "bimbingan belajar, bimbel online, les privat, tutor, tentor, belajar online, UTBK, olimpiade",
  openGraph: {
    title: "Tanya Tentor - Bimbingan Belajar Online Terpercaya",
    description: "Platform bimbingan belajar online terpercaya di Indonesia. Dapatkan bimbingan langsung dari tentor berpengalaman.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
