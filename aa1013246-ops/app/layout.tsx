import type { Metadata } from "next";
import { Changa } from "next/font/google";
import "./globals.css";
import { headers } from "next/headers";

const changa = Changa({
  variable: "--font-changa",
  subsets: ["arabic", "latin"],
  display: "swap",
  weight: ["400", "600", "700"],
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "الأعمال الذهبية للإستقدام | Golden Business Recruitment",
    template: "%s | الأعمال الذهبية للإستقدام",
  },
  description:
    "الأعمال الذهبية للاستقدام تقدم حلول متنوعه تناسب جميع الاحتياجات تحت اشراف نخبة من المختصين في مجال الاستقدام",
  alternates: {
    canonical: "/",
    languages: {
      ar: "/ar",
      en: "/en",
    },
  },
  openGraph: {
    type: "website",
    title: "الأعمال الذهبية للإستقدام",
    description:
      "الأعمال الذهبية للاستقدام تقدم حلول متنوعه تناسب جميع الاحتياجات تحت اشراف نخبة من المختصين في مجال الاستقدام",
    url: "/",
    siteName: "الأعمال الذهبية للإستقدام",
  },
  robots: { index: true, follow: true },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Default to Arabic; direction will be adjusted client-side if needed
  return (
    <html lang="ar" dir="rtl">
      <body className={`${changa.variable} antialiased`}>{children}</body>
    </html>
  );
}
