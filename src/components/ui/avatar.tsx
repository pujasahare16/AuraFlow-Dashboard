"use client";

interface AvatarProps {
  src?: string;
  initials?: string;
  name?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  status?: "online" | "offline" | "busy" | "away";
  className?: string;
}

const sizeClasses = {
  xs: "w-6 h-6 text-[10px]",
  sm: "w-8 h-8 text-[11px]",
  md: "w-10 h-10 text-[13px]",
  lg: "w-12 h-12 text-[14px]",
  xl: "w-16 h-16 text-[18px]",
};

const statusSizes = {
  xs: "w-2 h-2 border",
  sm: "w-2.5 h-2.5 border-[1.5px]",
  md: "w-3 h-3 border-2",
  lg: "w-3.5 h-3.5 border-2",
  xl: "w-4 h-4 border-2",
};

const statusColors = {
  online: "bg-success",
  offline: "bg-[var(--text-tertiary)]",
  busy: "bg-danger",
  away: "bg-warning",
};

const bgColors = [
  "bg-primary/10 text-primary",
  "bg-secondary/10 text-secondary",
  "bg-accent/10 text-accent",
  "bg-amber-100 text-amber-700",
  "bg-rose-100 text-rose-700",
  "bg-emerald-100 text-emerald-700",
  "bg-sky-100 text-sky-700",
];

function getColorFromName(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return bgColors[Math.abs(hash) % bgColors.length];
}

export function Avatar({
  src,
  initials,
  name,
  size = "md",
  status,
  className = "",
}: AvatarProps) {
  const displayInitials = initials || (name ? name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase() : "?");
  const colorClass = name ? getColorFromName(name) : bgColors[0];

  return (
    <div className={`relative inline-flex shrink-0 ${className}`}>
      {src ? (
        <img
          src={src}
          alt={name || "Avatar"}
          className={`${sizeClasses[size]} rounded-full object-cover`}
        />
      ) : (
        <div
          className={`
            ${sizeClasses[size]} ${colorClass}
            rounded-full flex items-center justify-center font-semibold select-none
          `}
          aria-label={name || "User avatar"}
        >
          {displayInitials}
        </div>
      )}
      {status && (
        <span
          className={`
            absolute -bottom-0.5 -right-0.5 rounded-full
            border-[var(--bg-card)]
            ${statusSizes[size]}
            ${statusColors[status]}
          `}
          aria-label={`Status: ${status}`}
        />
      )}
    </div>
  );
}
