import { cn } from '@/lib/utils'
import { ReactElement, useEffect, useRef } from 'react'

type HorizontalScrollProps = {
    children: ReactElement
    className?: string
}
export default function HorizontalScroll({
    children,
    className,
}: HorizontalScrollProps) {
    const ref = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const startX = useRef(0);
  const startLeft = useRef(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onPointerDown = (e: PointerEvent) => {
     
      if (e.button !== 0 && e.button !== 1) return;
      dragging.current = true;
      startX.current = e.clientX;
      startLeft.current = el.scrollLeft;
      el.setPointerCapture?.(e.pointerId);
    
      (el as HTMLElement).style.userSelect = "none";
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragging.current) return;
      e.preventDefault();
      const dx = e.clientX - startX.current;
      el.scrollLeft = startLeft.current - dx; 
    };

    const end = (e: PointerEvent) => {
      if (!dragging.current) return;
      dragging.current = false;
      (el as HTMLElement).style.userSelect = "";
      el.releasePointerCapture?.(e.pointerId);
    };

    const onWheel = (e: WheelEvent) => {
    
      e.preventDefault();
      el.scrollLeft -= e.deltaY;
    };

    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
    el.addEventListener("pointerleave", end);
    el.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerup", end);
      el.removeEventListener("pointercancel", end);
      el.removeEventListener("pointerleave", end);
      el.removeEventListener("wheel", onWheel);
    };
  }, []);

    return (
        <div
            ref={ref}
            className={cn(
                'no-scrollbar h-fit w-full overflow-x-auto',
                className
            )}
        >
            {children}
        </div>
    )
}
