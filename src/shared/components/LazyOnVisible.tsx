import { ReactNode, useEffect, useRef, useState } from "react";

/**
 * Renders `children` only after the placeholder enters the viewport.
 * Use to defer mounting heavy charts/widgets that live below the fold.
 *
 * - rootMargin defaults to "200px" so we start mounting just before scroll-in.
 * - `minHeight` reserves space → prevents Cumulative Layout Shift (CLS).
 * - Once visible we stop observing (mount once, keep mounted).
 */
export function LazyOnVisible({
  children,
  fallback,
  minHeight = 100,
  rootMargin = "200px",
}: {
  children: ReactNode;
  fallback?: ReactNode;
  minHeight?: number;
  rootMargin?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (visible) return;
    const node = ref.current;
    if (!node) return;
    // SSR / very old browsers fallback → just render immediately.
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [visible, rootMargin]);

  return (
    <div ref={ref} style={{ minHeight }}>
      {visible ? children : (fallback ?? <div className="h-full w-full animate-pulse rounded-md bg-muted/30" />)}
    </div>
  );
}
