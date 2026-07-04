import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from "@/components/header";
import Footer from "@/components/footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://selmarahim.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Selma Rahim — Full-Stack Developer for SaaS, Dashboards & MVPs",
    template: "%s — Selma Rahim",
  },
  description:
    "Full-stack developer building production-ready SaaS MVPs, dashboards, and API integrations with Next.js and TypeScript. Available for freelance projects.",
  keywords: [
    "freelance developer",
    "Next.js developer",
    "TypeScript developer",
    "SaaS MVP development",
    "dashboard development",
    "API integration",
  ],
  openGraph: {
    title: "Selma Rahim — Full-Stack Developer for SaaS, Dashboards & MVPs",
    description:
      "Full-stack developer building production-ready SaaS MVPs, dashboards, and API integrations with Next.js and TypeScript.",
    url: siteUrl,
    siteName: "Selma Rahim",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Selma Rahim — Full-Stack Developer for SaaS, Dashboards & MVPs",
    description:
      "Full-stack developer building production-ready SaaS MVPs, dashboards, and API integrations with Next.js and TypeScript.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`dark ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
