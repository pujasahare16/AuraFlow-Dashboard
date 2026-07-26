"use client";

import { type HTMLAttributes, forwardRef } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "interactive" | "glass" | "bordered";
  padding?: "none" | "sm" | "md" | "lg";
  noBorder?: boolean;
}

const paddingClasses = {
  none: "",
  sm: "p-4",
  md: "p-5",
  lg: "p-6",
};

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ variant = "default", padding = "md", noBorder, className = "", children, ...props }, ref) => {
    const baseClasses = {
      default: "card-base",
      interactive: "card-interactive",
      glass: "glass rounded-[var(--radius-lg)]",
      bordered: `bg-[var(--bg-card)] border-2 border-[var(--border-color)] rounded-[var(--radius-lg)]`,
    };

    return (
      <div
        ref={ref}
        className={`
          ${baseClasses[variant]}
          ${paddingClasses[padding]}
          ${noBorder ? "border-0" : ""}
          ${className}
        `}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";

function CardHeader({ className = "", children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`flex items-center justify-between mb-4 ${className}`} {...props}>
      {children}
    </div>
  );
}

function CardTitle({ className = "", children, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={`text-[15px] font-semibold text-[var(--text-primary)] ${className}`}
      {...props}
    >
      {children}
    </h3>
  );
}

function CardDescription({ className = "", children, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={`text-[13px] text-[var(--text-secondary)] mt-0.5 ${className}`}
      {...props}
    >
      {children}
    </p>
  );
}

export { Card, CardHeader, CardTitle, CardDescription };
export type { CardProps };
