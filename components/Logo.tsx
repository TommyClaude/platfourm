import { site } from "@/lib/site";

type LogoProps = {
  /** "dark" = charcoal wordmark (light backgrounds); "light" = white wordmark (dark backgrounds) */
  variant?: "dark" | "light";
  /** Render the wave mark in a single colour instead of the two-tone brand mark */
  monoMark?: boolean;
  className?: string;
};

/**
 * Platfourm logo — the two-tone "wave" mark recreated as crisp SVG, paired
 * with the PLATFOURM wordmark set in the site's display font so it always
 * matches the surrounding typography and scales perfectly.
 */
export default function Logo({ variant = "dark", monoMark = false, className = "" }: LogoProps) {
  const wordColor = variant === "light" ? "#ffffff" : "var(--color-ink)";

  const left = monoMark ? "currentColor" : "#27aae1";
  const right = monoMark ? "currentColor" : "#1466a6";
  const sliver = monoMark ? "currentColor" : "#9ad8f2";

  return (
    <span
      className={`inline-flex items-center gap-2.5 ${className}`}
      aria-label={site.name}
      role="img"
    >
      <svg
        viewBox="0 0 180 90"
        className="h-7 w-auto shrink-0 sm:h-8"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M 16.6 53.4 A 84 84 0 0 1 84.0 11.3 L 86.5 39.2 A 56 56 0 0 0 41.0 67.4 Z"
          fill={left}
        />
        <path
          d="M 96.0 11.3 A 84 84 0 0 1 163.4 53.4 L 139.0 67.4 A 56 56 0 0 0 93.5 39.2 Z"
          fill={right}
        />
        <path d="M 86.5 11.6 L 88.6 39.4 L 93.4 39.1 L 91.3 11.4 Z" fill={sliver} />
      </svg>
      <span
        className="font-display text-[1.35rem] font-extrabold uppercase leading-none tracking-[0.02em] sm:text-[1.5rem]"
        style={{ color: wordColor }}
      >
        Platfourm
      </span>
    </span>
  );
}
