import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import ScrollReveal from "@/components/ScrollReveal";
import { LanguageProvider } from "@/lib/language";
import BookingPrompt from "@/components/BookingPrompt";
import { siteDescription, siteTitle, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  alternates: { canonical: "/" },
  verification: {
    google: "I7FeY-_o-Va6y5b_Dzwb63NeefeT_mvzuS1L32h9PF0",
  },
  keywords: [
    "Anusaya Care",
    "AHCS",
    "home nursing Pune",
    "healthcare services Pimpri-Chinchwad",
    "patient care taker Pune",
    "elderly care Pune",
    "baby care services Pune",
    "physiotherapy at home Pune",
    "ambulance service Pune",
    "24/7 nursing care",
  ],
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
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-gray-800 antialiased">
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
