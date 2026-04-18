import { useEffect, useRef, useState } from "react";

/**
 * Lightweight count-up animation. Renders the final value as initial children
 * (server-paint stable) to avoid CLS, then animates from 0 on mount.
 */
export function CountUp({
  value, duration = 1200, suffix = "", decimals = 0, className,
}: { value: number; duration?: number; suffix?: string; decimals?: number; className?: string }) {
  const [n, setN] = useState(value);
  const startedRef = useRef(false);

  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    if (typeof window === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setN(value);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - p, 3);
      setN(value * eased);
      if (p < 1) raf = requestAnimationFrame(step);
      else setN(value);
    };
    setN(0);
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value, duration]);

  const formatted = decimals > 0 ? n.toFixed(decimals) : Math.round(n).toLocaleString("pt-PT");
  return <span className={className}>{formatted}{suffix}</span>;
}
