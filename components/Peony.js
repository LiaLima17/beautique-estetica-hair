"use client";

import { useEffect, useRef } from "react";

// Peonia em SVG: as petalas abrem conforme o scroll da hero,
// inspirado na referencia BLOOM que a Li guardou. Arte ilustrativa,
// nao e logo oficial da Beautique.
export default function Peony({ className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.style.setProperty("--bloom", "1");
      return undefined;
    }
    let frame = 0;
    const update = () => {
      const rect = node.getBoundingClientRect();
      const progress = Math.min(
        1,
        Math.max(0, (window.innerHeight * 0.85 - rect.top) / (window.innerHeight * 0.75))
      );
      node.style.setProperty("--bloom", String(0.25 + progress * 0.75));
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const petals = [
    { rotate: -64, scale: 1.05, tone: "petal-outer" },
    { rotate: -38, scale: 1.12, tone: "petal-outer" },
    { rotate: -14, scale: 1.18, tone: "petal-mid" },
    { rotate: 12, scale: 1.18, tone: "petal-mid" },
    { rotate: 38, scale: 1.12, tone: "petal-outer" },
    { rotate: 64, scale: 1.05, tone: "petal-outer" },
    { rotate: -26, scale: 0.82, tone: "petal-inner" },
    { rotate: 0, scale: 0.9, tone: "petal-inner" },
    { rotate: 26, scale: 0.82, tone: "petal-inner" },
  ];

  return (
    <div ref={ref} className={`peony ${className}`} aria-hidden="true">
      <svg viewBox="0 0 400 400" role="presentation" focusable="false">
        <defs>
          <radialGradient id="peony-core" cx="50%" cy="62%" r="55%">
            <stop offset="0%" stopColor="#F6DFD8" />
            <stop offset="55%" stopColor="#D9A7B0" />
            <stop offset="100%" stopColor="#C98A9A" />
          </radialGradient>
        </defs>
        {petals.map((petal, index) => (
          <path
            key={index}
            className={`petal ${petal.tone}`}
            d="M200 330 C 128 300, 96 196, 132 96 C 152 42, 248 42, 268 96 C 304 196, 272 300, 200 330 Z"
            style={{
              transform: `rotate(calc(${petal.rotate}deg * var(--bloom, 0.4))) scale(${petal.scale})`,
              transformOrigin: "200px 330px",
            }}
          />
        ))}
        <circle className="peony-center" cx="200" cy="252" r="64" fill="url(#peony-core)" />
        {[
          [182, 244],
          [200, 236],
          [218, 244],
          [190, 258],
          [210, 258],
          [200, 270],
        ].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} className="peony-dot" cx={cx} cy={cy} r="5" />
        ))}
      </svg>
    </div>
  );
}
