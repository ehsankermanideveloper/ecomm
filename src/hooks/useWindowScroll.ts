import { useEffect, useState } from "react";

export function useWindowScroll<T extends HTMLElement>(
  targetRef?: React.RefObject<T>,
  offset: number = 0
) {
  const [scrollY, setScrollY] = useState(0);
  const [isAtTarget, setIsAtTarget] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrollY(currentY);

      if (targetRef?.current) {
        const rect = targetRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        const reached = rect.top + rect.height <= windowHeight + offset;

        setIsAtTarget(reached);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [targetRef, offset]);

  return { scrollY, isAtTarget };
}
