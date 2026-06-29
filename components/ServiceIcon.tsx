type IconProps = { name: string; className?: string };

/**
 * Lightweight, consistent line icons for the services grid.
 * Stroke uses currentColor so colour is controlled by the parent.
 */
export default function ServiceIcon({ name, className = "" }: IconProps) {
  const common = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  switch (name) {
    case "build": // new builds — crane / building
      return (
        <svg {...common}>
          <path d="M4 21h16" />
          <path d="M6 21V8l7-3v16" />
          <path d="M13 21V9l5 2v10" />
          <path d="M9 9h0M9 12h0M9 15h0" />
        </svg>
      );
    case "renovate": // renovation — trowel / tools
      return (
        <svg {...common}>
          <path d="M14.7 6.3a2 2 0 0 1 2.8 0l.2.2a2 2 0 0 1 0 2.8L9 18l-4 1 1-4Z" />
          <path d="M13 8l3 3" />
          <path d="M3 21h7" />
        </svg>
      );
    case "fitout": // commercial fitout — layout
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M3 9h18" />
          <path d="M9 9v11" />
        </svg>
      );
    case "care": // aged care — heart shield
      return (
        <svg {...common}>
          <path d="M12 21s-7-4.3-7-9.5A3.5 3.5 0 0 1 12 8a3.5 3.5 0 0 1 7 3.5C19 16.7 12 21 12 21Z" />
        </svg>
      );
    case "education": // education — graduation cap
      return (
        <svg {...common}>
          <path d="M3 9l9-4 9 4-9 4-9-4Z" />
          <path d="M7 11v4c0 1 2.2 2.5 5 2.5s5-1.5 5-2.5v-4" />
          <path d="M21 9v4" />
        </svg>
      );
    case "access": // SDA / accessibility
      return (
        <svg {...common}>
          <circle cx="12" cy="4.5" r="1.6" />
          <path d="M8 8h6l-.5 4H16l2 6" />
          <path d="M13.5 12a5 5 0 1 1-5 6" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
        </svg>
      );
  }
}
