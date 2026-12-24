export type IconName =
  | "academy"
  | "arrow"
  | "check"
  | "close"
  | "heart"
  | "homecare"
  | "layers"
  | "menu"
  | "people"
  | "spark"
  | "target";

export default function Icon({
  name,
  className,
}: {
  name: IconName;
  className?: string;
}) {
  const sharedProps = {
    "aria-hidden": true as const,
    className,
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.7,
    viewBox: "0 0 24 24",
  };

  switch (name) {
    case "academy":
      return (
        <svg {...sharedProps}>
          <path d="M4 5.5h5.2A3.8 3.8 0 0 1 13 9.3V20a3 3 0 0 0-3-3H4z" />
          <path d="M20 5.5h-3.2A3.8 3.8 0 0 0 13 9.3V20a3 3 0 0 1 3-3h4z" />
          <path d="M7 9h2M7 12h2M16 9h1" />
        </svg>
      );
    case "arrow":
      return (
        <svg {...sharedProps}>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      );
    case "check":
      return (
        <svg {...sharedProps}>
          <path d="m5 12.5 4.2 4.2L19 7" />
        </svg>
      );
    case "close":
      return (
        <svg {...sharedProps}>
          <path d="m6 6 12 12M18 6 6 18" />
        </svg>
      );
    case "heart":
      return (
        <svg {...sharedProps}>
          <path d="M20.5 8.8c0 5.1-8.5 10-8.5 10s-8.5-4.9-8.5-10A4.4 4.4 0 0 1 12 6.4a4.4 4.4 0 0 1 8.5 2.4Z" />
          <path d="M3.8 12h4l2-3.3 3 6 2-3.2h5.4" />
        </svg>
      );
    case "homecare":
      return (
        <svg {...sharedProps}>
          <path d="m3.5 10 8.5-7 8.5 7" />
          <path d="M5.5 9v11h13V9M9 20v-6h6v6" />
          <path d="M12 6.7v2.8M10.6 8.1h2.8" />
        </svg>
      );
    case "layers":
      return (
        <svg {...sharedProps}>
          <path d="m12 3 9 5-9 5-9-5 9-5Z" />
          <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
        </svg>
      );
    case "menu":
      return (
        <svg {...sharedProps}>
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      );
    case "people":
      return (
        <svg {...sharedProps}>
          <circle cx="9" cy="8" r="3" />
          <path d="M3.5 20v-1.5a5.5 5.5 0 0 1 11 0V20zM16 5.3a3 3 0 0 1 0 5.7M17 14a4.5 4.5 0 0 1 3.5 4.4V20h-3" />
        </svg>
      );
    case "spark":
      return (
        <svg {...sharedProps}>
          <path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z" />
          <path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16ZM5 3l.6 1.4L7 5l-1.4.6L5 7l-.6-1.4L3 5l1.4-.6L5 3Z" />
        </svg>
      );
    case "target":
      return (
        <svg {...sharedProps}>
          <circle cx="12" cy="12" r="8.5" />
          <circle cx="12" cy="12" r="4.5" />
          <path d="m12 12 7-7M16 5h3v3" />
        </svg>
      );
  }
}
