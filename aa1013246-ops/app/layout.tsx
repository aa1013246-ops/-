import type { Metadata } from "next";
import { Changa } from "next/font/google";
import "./globals.css";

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
    default: "الأعمال الذهبية للأستقدام | Golden Business for Recruitment",
    template: "%s | الأعمال الذهبية للأستقدام",
  },
  description:
    "الأعمال الذهبية للأستقدام تقدم حلول متنوعه تناسب جميع الاحتياجات تحت اشراف نخبة من المختصين في مجال الاستقدام",
  alternates: {
    canonical: "/",
    languages: {
      ar: "/ar",
      en: "/en",
    },
  },
  openGraph: {
    type: "website",
    title: "الأعمال الذهبية للأستقدام",
    description:
      "الأعمال الذهبية للأستقدام تقدم حلول متنوعه تناسب جميع الاحتياجات تحت اشراف نخبة من المختصين في مجال الاستقدام",
    url: "/",
    siteName: "الأعمال الذهبية للأستقدام",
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
  return (
    <html lang="ar" dir="rtl">
      <body className={`${changa.variable} antialiased`}>{children}</body>
    </html>
  );
}
