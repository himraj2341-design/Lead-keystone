"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";

/**
 * Opens every page at the top.
 * Back/forward keeps the browser's restored position, and #section links still go to their section.
 */
export function ScrollToTop() {
  const pathname = usePathname();
  const previousPath = useRef(pathname);
  const poppedPath = useRef<string | null>(null);

  useEffect(() => {
    const onPopState = () => {
      poppedPath.current = window.location.pathname;
    };
    // A link to the page already open causes no navigation, so scroll up here.
    const onClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (!link || link.target === "_blank" || link.origin !== window.location.origin || link.hash) return;
      if (link.pathname === window.location.pathname) window.scrollTo({ top: 0 });
    };
    window.addEventListener("popstate", onPopState);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("popstate", onPopState);
      document.removeEventListener("click", onClick);
    };
  }, []);

  useLayoutEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    const isBackOrForward = poppedPath.current === pathname;
    poppedPath.current = null;
    if (isBackOrForward || window.location.hash) return;
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}
