"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function useScrollAnimation(selector: string, animation: gsap.TweenVars) {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const elements = document.querySelectorAll(selector);
    
    elements.forEach((element) => {
      gsap.from(element, {
        ...animation,
        scrollTrigger: {
          trigger: element,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [selector, animation]);
}
