import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/use-motion";

/** Custom cursor: soft accent halo that lags behind the pointer. Desktop only. */
export function Cursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    if (window.matchMedia("(hover: none)").matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      const interactive = (e.target as HTMLElement)?.closest(
        "a,button,[role='button'],input,summary",
      );
      ring.dataset["hot"] = interactive ? "true" : "false";
    };

    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    document.body.style.cursor = "none";

    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
      document.body.style.cursor = "";
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100] hidden md:block">
      <div
        ref={ringRef}
        data-hot="false"
        className="absolute -top-5 -left-5 h-10 w-10 rounded-full border border-accent/50 transition-[width,height,background-color,opacity] duration-300 data-[hot=true]:bg-accent/15 data-[hot=true]:opacity-100"
      />
      <div className="absolute inset-0">
        <div
          ref={dotRef}
          className="absolute -top-[3px] -left-[3px] h-1.5 w-1.5 rounded-full bg-accent"
        />
      </div>
    </div>
  );
}
