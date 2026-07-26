"use client";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "success" | "warning" | "danger" | "info" | "primary" | "secondary";
  size?: "sm" | "md";
  dot?: boolean;
  className?: string;
}

const variantClasses: Record<string, string> = {
  default: "bg-[var(--bg-hover)] text-[var(--text-secondary)]",
  success: "bg-success-light text-green-700",
  warning: "bg-warning-light text-amber-700",
  danger: "bg-danger-light text-red-700",
  info: "bg-info-light text-blue-700",
  primary: "bg-primary-50 text-primary",
  secondary: "bg-purple-50 text-secondary",
};

const dotColors: Record<string, string> = {
  default: "bg-[var(--text-tertiary)]",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
  info: "bg-info",
  primary: "bg-primary",
  secondary: "bg-secondary",
};

export function Badge({
  children,
  variant = "default",
  size = "sm",
  dot,
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`
        inline-flex items-center font-medium rounded-full
        ${size === "sm" ? "px-2 py-0.5 text-[11px] gap-1" : "px-2.5 py-1 text-[12px] gap-1.5"}
        ${variantClasses[variant]}
        ${className}
      `}
    >
      {dot && (
        <span className={`w-1.5 h-1.5 rounded-full ${dotColors[variant]}`} />
      )}
      {children}
    </span>
  );
}
