"use client"

import { useEffect } from "react"

export default function GlobalFocusHandler() {
  useEffect(() => {
    const handleFocus = (e: FocusEvent) => {
      const target = e.target as HTMLElement;
      
      const isInput = target.tagName === "INPUT" || target.tagName === "TEXTAREA";
      
      if (isInput) {
        setTimeout(() => {
          target.scrollIntoView({
            behavior: "smooth",
            block: "center", 
          });
        }, 300); 
      }
    };

    window.addEventListener("focus", handleFocus, true);

    return () => {
      window.removeEventListener("focus", handleFocus, true);
    };
  }, []);

  return null;
}