"use client";

import { Cloud, Sun } from "lucide-react";

export function WeatherWidget() {
  return (
    <div className="flex items-center gap-3">
      <div className="relative">
        <Sun size={28} className="text-amber-400" />
        <Cloud size={16} className="text-[var(--text-tertiary)] absolute -bottom-0.5 -right-1" />
      </div>
      <div>
        <p className="text-[16px] font-semibold text-[var(--text-primary)]">24°C</p>
        <p className="text-[11px] text-[var(--text-tertiary)]">San Francisco</p>
      </div>
    </div>
  );
}
