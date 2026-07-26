"use client";

interface SkeletonProps {
  className?: string;
  variant?: "text" | "circular" | "rectangular";
  width?: string | number;
  height?: string | number;
}

export function Skeleton({
  className = "",
  variant = "rectangular",
  width,
  height,
}: SkeletonProps) {
  const variantClasses = {
    text: "rounded-[var(--radius-xs)]",
    circular: "rounded-full",
    rectangular: "rounded-[var(--radius-md)]",
  };

  return (
    <div
      className={`skeleton ${variantClasses[variant]} ${className}`}
      style={{ width, height }}
      aria-hidden="true"
    />
  );
}

export function SkeletonCard() {
  return (
    <div className="card-base p-5">
      <div className="flex items-center justify-between mb-4">
        <Skeleton width={100} height={14} variant="text" />
        <Skeleton width={32} height={32} variant="circular" />
      </div>
      <Skeleton width={140} height={28} variant="text" className="mb-2" />
      <Skeleton width={80} height={12} variant="text" />
    </div>
  );
}

export function SkeletonTable() {
  return (
    <div className="card-base p-5 space-y-3">
      <Skeleton height={14} variant="text" className="w-1/3" />
      <div className="space-y-2 mt-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex items-center gap-3">
            <Skeleton width={32} height={32} variant="circular" />
            <Skeleton height={14} variant="text" className="flex-1" />
            <Skeleton width={80} height={14} variant="text" />
          </div>
        ))}
      </div>
    </div>
  );
}
