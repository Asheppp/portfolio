type Props = {
  /** "light": black keycap on white surfaces. "dark": white keycap on black. */
  variant?: "light" | "dark";
  size?: number;
  className?: string;
};

/** Keycap "IH" logo: rounded square with a slightly darker base, bold IH and a small blue dot. */
export function Logo({ variant = "light", size = 36, className = "" }: Props) {
  const face = variant === "light" ? "#111111" : "#FFFFFF";
  const base = variant === "light" ? "#000000" : "#D1D5DB";
  const text = variant === "light" ? "#FFFFFF" : "#111111";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <rect x="2" y="4" width="36" height="34" rx="9" fill={base} />
      <rect x="2" y="2" width="36" height="32" rx="9" fill={face} />
      <circle cx="9.5" cy="9" r="2.2" fill="#2563EB" />
      <text
        x="20"
        y="24.5"
        textAnchor="middle"
        fontFamily="var(--font-inter), system-ui, sans-serif"
        fontWeight="800"
        fontSize="14"
        letterSpacing="-0.5"
        fill={text}
      >
        IH
      </text>
    </svg>
  );
}
