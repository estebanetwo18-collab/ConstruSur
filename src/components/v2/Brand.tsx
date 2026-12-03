import { LOGO_MARK, LOGO_WORD } from "./logoPaths";

/**
 * Símbolo oficial de ConstruSur (la "S" con la casa).
 * · variant "fill": símbolo sólido.
 * · variant "outline": solo contorno (decorativo, fondos).
 * · progress (0–1): dibuja el contorno con el scroll y al final rellena.
 */
export function Monogram({
  className = "",
  variant = "fill",
  strokeWidth = 6,
  progress,
}: {
  className?: string;
  variant?: "fill" | "outline";
  strokeWidth?: number;
  progress?: number;
}) {
  const drawing = progress !== undefined;
  const p = drawing ? Math.max(0, Math.min(1, progress)) : 1;
  const trazo = drawing ? Math.min(1, p * 1.25) : 1; // primero se dibuja…
  const relleno = drawing ? Math.max(0, (p - 0.7) / 0.3) : 1; // …y al final se rellena
  return (
    <svg viewBox={LOGO_MARK.viewBox} aria-hidden className={className} fill="none">
      <path
        d={LOGO_MARK.d}
        fillRule="evenodd"
        fill={variant === "fill" ? "currentColor" : "none"}
        fillOpacity={variant === "fill" ? relleno : 0}
        stroke={variant === "outline" || drawing ? "currentColor" : "none"}
        strokeWidth={strokeWidth}
        vectorEffect="non-scaling-stroke"
        pathLength={1}
        style={drawing ? { strokeDasharray: 1, strokeDashoffset: 1 - trazo } : undefined}
      />
    </svg>
  );
}

/** Logo horizontal: símbolo + palabra "ConstruSur". */
export function V2Logo({ className = "", height = 36 }: { className?: string; height?: number }) {
  const [, , mw, mh] = LOGO_MARK.viewBox.split(" ").map(Number);
  const [, , ww, wh] = LOGO_WORD.viewBox.split(" ").map(Number);
  const markW = (height * mw) / mh;
  const wordH = height * 0.42;
  const wordW = (wordH * ww) / wh;
  return (
    <span className={`inline-flex items-center gap-2.5 text-white ${className}`} aria-label="ConstruSur">
      <svg viewBox={LOGO_MARK.viewBox} width={markW} height={height} aria-hidden className="shrink-0">
        <path d={LOGO_MARK.d} fillRule="evenodd" fill="currentColor" />
      </svg>
      <svg viewBox={LOGO_WORD.viewBox} width={wordW} height={wordH} aria-hidden className="shrink-0">
        <path d={LOGO_WORD.d} fillRule="evenodd" fill="currentColor" />
      </svg>
    </span>
  );
}
