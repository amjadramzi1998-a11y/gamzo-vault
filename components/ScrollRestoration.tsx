
"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export default function ScrollRestoration() {
  const pathname = usePathname();
  const initialLoadChecked = useRef(false);

  useEffect(() => {
    window.history.scrollRestoration = "manual";

    // فحص نوع التحميل مرة واحدة فقط
    if (!initialLoadChecked.current) {
      initialLoadChecked.current = true;

      const navigationEntry = performance.getEntriesByType(
        "navigation"
      )[0] as PerformanceNavigationTiming | undefined;

      if (navigationEntry?.type === "reload") {
        sessionStorage.removeItem("atom-return-path");
        sessionStorage.removeItem("atom-return-card");

        window.scrollTo(0, 0);

        requestAnimationFrame(() => {
          window.scrollTo(0, 0);
        });

        return;
      }
    }

    // استعادة مكان الكارت عند الرجوع
    const returnPath = sessionStorage.getItem("atom-return-path");
    const cardId = sessionStorage.getItem("atom-return-card");

    if (returnPath !== pathname || !cardId) return;

    let restored = false;

    const restoreCard = () => {
      if (restored) return;

      const card = document.getElementById(cardId);

      if (card) {
        restored = true;

        card.scrollIntoView({
          behavior: "instant",
          block: "center",
        });

        sessionStorage.removeItem("atom-return-path");
        sessionStorage.removeItem("atom-return-card");

        observer.disconnect();
      }
    };

    const observer = new MutationObserver(restoreCard);

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    restoreCard();

    return () => {
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
