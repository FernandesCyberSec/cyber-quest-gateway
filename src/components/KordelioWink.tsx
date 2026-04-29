import { useEffect, useState } from "react";

/**
 * Floating Kordélio mascot that winks + smiles whenever `trigger` increments.
 * Renders fixed at bottom-right; auto-hides after ~2.5s.
 */
export function KordelioWink({ trigger }: { trigger: number }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (trigger <= 0) return;
    setVisible(true);
    const id = window.setTimeout(() => setVisible(false), 2500);
    return () => window.clearTimeout(id);
  }, [trigger]);

  if (!visible) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 pointer-events-none animate-in fade-in zoom-in duration-300"
    >
      <div className="relative">
        <div className="absolute inset-0 rounded-full bg-accent/30 blur-xl animate-pulse" aria-hidden="true" />
        <img
          src="/icons/kordelio-wink.png"
          alt=""
          width={96}
          height={96}
          className="relative h-24 w-24 drop-shadow-lg"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute -top-2 -right-2 rounded-full bg-success/90 text-white text-[10px] font-bold px-2 py-0.5 shadow-md">
          ✓
        </div>
      </div>
    </div>
  );
}
