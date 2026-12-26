import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ScrollReveal from "@/components/ScrollReveal";
import { LanguageProvider } from "@/lib/language";
import BookingPrompt from "@/components/BookingPrompt";
import { siteDescription, siteTitle, siteUrl } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  alternates: { canonical: "/" },
  verification: {
    google: "I7FeY-_o-Va6y5b_Dzwb63NeefeT_mvzuS1L32h9PF0",
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "/",
    images: [{ url: "/anusaya-logo.jpeg", width: 800, height: 800, alt: "Anusaya Health Care Services logo" }],
    type: "website",
    locale: "en_IN",
    siteName: "Anusaya Health Care Services",
  },
  twitter: { card: "summary", title: siteTitle, description: siteDescription, images: ["/anusaya-logo.jpeg"] },
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png", sizes: "96x96" }],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} bg-white text-gray-800 antialiased`}>
        <LanguageProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
          <BookingPrompt />
          <ScrollReveal />
        </LanguageProvider>
      </body>
    </html>
  );
}
