import type { CSSProperties } from "react";

// Far, middle and near flakes: small, faint and slow up to large, bright and quick.
const LAYERS = [
  { count: 34, size: [6, 9], opacity: [0.3, 0.5], seconds: [16, 24] },
  { count: 18, size: [11, 15], opacity: [0.5, 0.75], seconds: [11, 16] },
  { count: 8, size: [18, 26], opacity: [0.7, 0.9], seconds: [8, 12] },
];

// Repeatable "random" numbers, so the server and browser render the same flakes.
const random = (seed: number) => {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};
const between = ([min, max]: number[], seed: number) =>
  Math.round((min + random(seed) * (max - min)) * 100) / 100;

const FLAKES = LAYERS.flatMap((layer, depth) =>
  Array.from({ length: layer.count }, (_, i) => {
    const seed = depth * 100 + i + 1;
    const seconds = between(layer.seconds, seed + 0.3);
    return {
      key: seed,
      size: between(layer.size, seed + 0.1),
      style: {
        // One flake per column, nudged, so they never bunch up on one side.
        left: `${Math.round(((i + random(seed)) / layer.count) * 10000) / 100}%`,
        opacity: between(layer.opacity, seed + 0.2),
        "--fall": `${seconds}s`,
        // Negative delays fill the whole hero from the first frame.
        "--delay": `-${between([0, seconds], seed + 0.4)}s`,
        "--sway": `${between([3, 6], seed + 0.5)}s`,
        "--drift": `${between([8, 12 + depth * 14], seed + 0.6)}px`,
        "--turn": `${random(seed + 0.7) > 0.5 ? "" : "-"}${between([40, 160], seed + 0.8)}deg`,
      } as CSSProperties,
    };
  }),
);

/** Christmas snow over the home hero. Decorative only: it never blocks clicks. */
export function HeroSnow({ paused }: { paused: boolean }) {
  return (
    <div aria-hidden="true" className="hero-snow" data-paused={paused}>
      {/* Snowflake drawn once, reused by every flake (Font Awesome Free, CC BY 4.0). */}
      <svg width="0" height="0" className="absolute">
        <symbol id="hero-snowflake" viewBox="0 0 448 512">
          <path
            fill="currentColor"
            d="M224 0c13.3 0 24 10.7 24 24v46.1l23-23c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9l-57 57v76.5l66.2-38.2L335 98.5c3.4-12.8 16.6-20.4 29.4-17s20.4 16.6 17 29.4l-8.4 31.3l37.1-21.4c11.5-6.6 26.2-2.7 32.8 8.8s2.7 26.2-8.8 32.8L397 183.8l31.5 8.4c12.8 3.4 20.4 16.6 17 29.4s-16.6 20.4-29.4 17l-77.8-20.9L272 256l66.2 38.2l77.8-20.9c12.8-3.4 26 4.2 29.4 17s-4.2 26-17 29.4l-31.4 8.5l37.1 21.4c11.5 6.6 15.4 21.3 8.8 32.8s-21.3 15.4-32.8 8.8L373 369.8l8.4 31.5c3.4 12.8-4.2 26-17 29.4s-26-4.2-29.4-17l-20.9-77.8l-66.1-38.3v76.5l57 57c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0l-23-23v46.1c0 13.3-10.7 24-24 24s-24-10.7-24-24V442l-23 23c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l57-57v-76.5L134 335.8l-20.9 77.8c-3.4 12.8-16.6 20.4-29.4 17s-20.4-16.6-17-29.4l8.3-31.4l-37.1 21.4c-11.5 6.6-26.2 2.7-32.8-8.8s-2.7-26.2 8.8-32.8L51 328.2l-31.5-8.4c-12.8-3.4-20.4-16.6-17-29.4s16.6-20.4 29.4-17l77.8 20.9L176 256l-66.2-38.2l-77.9 20.8c-12.8 3.4-26-4.2-29.4-17s4.2-26 17-29.4l31.5-8.4l-37.1-21.4c-11.5-6.6-15.4-21.3-8.8-32.8s21.3-15.4 32.8-8.8L75 142.2l-8.4-31.5c-3.4-12.8 4.2-26 17-29.4s26 4.2 29.4 17l20.9 77.8l66.1 38.3v-76.5L143 81c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l23 23L200 24c0-13.3 10.7-24 24-24"
          />
        </symbol>
      </svg>
      {FLAKES.map((flake) => (
        <span key={flake.key} className="hero-flake" style={flake.style}>
          <svg width={flake.size} height={Math.round(flake.size * 1.14)}>
            <use href="#hero-snowflake" />
          </svg>
        </span>
      ))}
    </div>
  );
}
