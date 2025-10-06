
"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function VisitorTrackerClient() {
  const pathname = usePathname();

  useEffect(() => {
    // Solo trackear páginas públicas (no admin, no api)
    if (pathname && !pathname.startsWith("/admin") && !pathname.startsWith("/api")) {
      fetch("/api/track-visitor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ip: "client-side", // La IP se obtendrá del lado del servidor
          page: pathname,
          referrer: document.referrer || null,
          userAgent: navigator.userAgent || null,
        }),
      }).catch(err => console.error("Error tracking visitor:", err));
    }
  }, [pathname]);

  return null;
}
