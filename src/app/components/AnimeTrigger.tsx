"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export default function ForceReloadOnRouteChange() {
  const pathname = usePathname();
  const firstLoad = useRef(true);

  useEffect(() => {
    if (firstLoad.current) {
      firstLoad.current = false;
      return;
    }

    window.location.reload();
  }, [pathname]);

  return null;
}
