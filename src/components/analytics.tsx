"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

// Extender la interfaz Window para incluir gtag
declare global {
  interface Window {
    gtag: (
      command: "config" | "event",
      targetId: string,
      config?: Record<string, unknown>
    ) => void;
  }
}

export function Analytics() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (pathname) {
      // Track page view
      if (typeof window !== "undefined" && window.gtag) {
        const gaId = process.env.NEXT_PUBLIC_GA_ID;
        if (gaId) {
          window.gtag("config", gaId, {
            page_path: pathname,
          });
        }
      }
    }
  }, [pathname, searchParams]);

  return null;
}
