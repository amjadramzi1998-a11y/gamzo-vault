
"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollRestoration() {
  const pathname = usePathname();

  useEffect(() => {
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
