"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function FAB() {
  const [safeInset, setSafeInset] = useState({ right: 16, bottom: 16 });
  useEffect(() => {
    const s = (name: string) => parseInt(getComputedStyle(document.documentElement).getPropertyValue(name)) || 0;
    const getEnv = (n: string) => (typeof window !== "undefined" ? Number((window as any).CSS?.escape?.(n)) : 0);
    setSafeInset({ right: 16, bottom: 16 });
  }, []);

  const base =
    "fixed z-50 flex flex-col gap-3" +
    "";

  return (
    <div
      className={base}
      style={{
        right: `calc(env(safe-area-inset-right, 0px) + 16px)`,
        bottom: `calc(env(safe-area-inset-bottom, 0px) + 16px)`,
      }}
    >
      <Link
        href="https://wa.me/96566023227"
        target="_blank"
        aria-label="WhatsApp"
        className="focus:outline-none focus:ring-4 focus:ring-[#25D366]/30 rounded-full"
      >
        <span
          className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:brightness-110 transition"
          aria-hidden
        >
          {/* WhatsApp icon */}
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" className="w-7 h-7" fill="currentColor">
            <path d="M19.11 17.45c-.3-.15-1.76-.86-2.03-.96-.27-.1-.47-.15-.68.15-.2.3-.77.96-.95 1.16-.17.2-.35.22-.65.08-.3-.15-1.28-.47-2.44-1.5-.9-.8-1.5-1.78-1.68-2.08-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.38-.03-.53-.08-.15-.68-1.64-.93-2.25-.24-.58-.49-.5-.68-.5-.17 0-.37-.02-.57-.02-.2 0-.53.08-.8.38-.27.3-1.05 1.02-1.05 2.48s1.08 2.88 1.23 3.08c.15.2 2.13 3.25 5.15 4.55.72.31 1.28.5 1.72.64.72.23 1.38.2 1.9.12.58-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.18-1.42-.07-.12-.27-.2-.57-.36z"/>
            <path d="M26.66 5.34A12.28 12.28 0 0016 .72C7.8.72 1.12 7.4 1.12 15.56c0 2.6.73 5.08 2.13 7.27L1 31l8.34-2.18a15.2 15.2 0 006.66 1.53c8.16 0 14.84-6.68 14.84-14.84 0-3.96-1.54-7.68-4.18-10.34zM16 28.2c-2.3 0-4.56-.6-6.54-1.74l-.47-.27-4.94 1.3 1.32-4.82-.3-.5A12.24 12.24 0 013.28 15.6C3.28 8.58 8.98 2.88 16 2.88c3.3 0 6.41 1.28 8.75 3.62a12.28 12.28 0 013.62 8.74c0 7.02-5.7 12.96-12.99 12.96z"/>
          </svg>
        </span>
      </Link>
      <Link href="tel:+96566023227" aria-label="Call" className="focus:outline-none focus:ring-4 focus:ring-amber-400/30 rounded-full">
        <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-amber-500 text-white shadow-lg hover:brightness-110 transition" aria-hidden>
          {/* Phone icon */}
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
            <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.1.37 2.3.57 3.58.57a1 1 0 011 1v3.5a1 1 0 01-1 1C11.85 21.81 2.19 12.15 2.19 0.99a1 1 0 011-1H6.7a1 1 0 011 1c0 1.28.2 2.48.57 3.58a1 1 0 01-.25 1.01l-2.4 2.21z"/>
          </svg>
        </span>
      </Link>
    </div>
  );
}
