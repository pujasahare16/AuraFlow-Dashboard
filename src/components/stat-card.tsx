"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, type LucideIcon } from "lucide-react";
import { useAnimatedCounter } from "@/hooks/use-animated-counter";

interface StatCardProps {
  title: string;
  value: number;
  change: number;
  trend: "up" | "down";
  prefix?: string;
  suffix?: string;
  icon: LucideIcon;
  iconColor?: string;
  iconBg?: string;
  sparkline?: number[];
  size?: "default" | "large";
  delay?: number;
}

export function StatCard({
  title,
  value,
  change,
  trend,
  prefix = "",
  suffix = "",
  icon: Icon,
  iconColor = "text-primary",
  iconBg = "bg-primary-50",
  sparkline,
  size = "default",
  delay = 0,
}: StatCardProps) {
  const animatedValue = useAnimatedCounter(value, 1200, 0);
  const isPositive = trend === "up";

  const formatValue = (val: number) => {
    if (val >= 1000000) return `${(val / 1000000).toFixed(1)}M`;
    if (val >= 1000) return `${(val / 1000).toFixed(val >= 10000 ? 0 : 1)}K`;
    return val.toFixed(suffix === "%" ? 2 : 0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      className="card-interactive p-5"
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-[13px] font-medium text-[var(--text-secondary)] mb-2">{title}</p>
          <div className="flex items-baseline gap-1">
            <span className={`${size === "large" ? "text-[28px]" : "text-[24px]"} font-bold text-[var(--text-primary)] tracking-tight`}>
              {prefix}{formatValue(animatedValue)}{suffix}
            </span>
          </div>
          <div className="flex items-center gap-1.5 mt-2">
            <span className={`
              inline-flex items-center gap-0.5 text-[12px] font-semibold px-1.5 py-0.5 rounded-full
              ${isPositive ? "text-green-700 bg-success-light" : "text-red-700 bg-danger-light"}
            `}>
              {isPositive ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
              {Math.abs(change)}%
            </span>
            <span className="text-[11px] text-[var(--text-tertiary)]">vs last month</span>
          </div>
        </div>

        <div className={`${iconBg} ${iconColor} p-2.5 rounded-[var(--radius-md)]`}>
          <Icon size={20} />
        </div>
      </div>

      {/* Mini Sparkline */}
      {sparkline && sparkline.length > 0 && (
        <div className="mt-4 flex items-end gap-[3px] h-8">
          {sparkline.map((val, i) => {
            const max = Math.max(...sparkline);
            const height = (val / max) * 100;
            return (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${height}%` }}
                transition={{ duration: 0.8, delay: delay + i * 0.05 }}
                className={`flex-1 rounded-sm ${i === sparkline.length - 1 ? "bg-primary" : "bg-primary/20"}`}
              />
            );
          })}
        </div>
      )}
    </motion.div>
  );
}
