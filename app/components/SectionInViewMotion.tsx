"use client";

import { useEffect } from "react";
import { animate, inView } from "motion";

const sectionSelector = "[data-scroll-reveal]";

export default function SectionInViewMotion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    document.documentElement.classList.add("scroll-reveal-ready");

    const stopObserving = inView(
      sectionSelector,
      (element) => {
        animate(
          element,
          { opacity: 1, x: [-100, 0] },
          {
            duration: 0.9,
            ease: [0.17, 0.55, 0.55, 1],
          },
        );

        return () =>
          animate(
            element,
            { opacity: 0, x: -100 },
            {
              duration: 0.35,
              ease: [0.17, 0.55, 0.55, 1],
            },
          );
      },
      { amount: "some" },
    );

    return () => {
      stopObserving();
      document.documentElement.classList.remove("scroll-reveal-ready");
    };
  }, []);

  return null;
}
