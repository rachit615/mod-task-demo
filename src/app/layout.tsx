import type { Metadata } from "next";
import { Inter, Noto_Sans } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const noto = Noto_Sans({
  variable: "--font-noto",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Department of Defence Production | Ministry of Defence, Government of India",
  description:
    "Department of Defence Production (DDP), Ministry of Defence, Government of India — schemes, tenders, organisations and news for citizens, industry and armed forces.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${noto.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-white text-[var(--foreground)] antialiased">
        <a
          href="#main-content"
          className="skip-link sr-only focus:not-sr-only fixed left-2 top-2 z-[100] -translate-y-24 rounded-sm bg-gold-500 px-4 py-2 text-sm font-semibold text-navy-900 transition-transform"
        >
          Skip to main content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
