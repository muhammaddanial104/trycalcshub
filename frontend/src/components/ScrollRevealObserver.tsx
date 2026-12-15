"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollRevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const revealAll = () => {
      document
        .querySelectorAll<HTMLElement>("[data-reveal]")
        .forEach((el) => el.setAttribute("data-reveal", "visible"));
    };

    if (reduced || typeof IntersectionObserver === "undefined") {
      revealAll();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-reveal", "visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -20px 0px" }
    );

    const observePending = () => {
      document
        .querySelectorAll<HTMLElement>('[data-reveal=""]')
        .forEach((el) => observer.observe(el));
    };

    observePending();

    const mut = new MutationObserver(() => observePending());
    mut.observe(document.body, { childList: true, subtree: true });

    return () => {
      mut.disconnect();
      observer.disconnect();
    };
  }, [pathname]);

  return null;
}
