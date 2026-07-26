"use client";

import { useEffect, useState } from "react";

export function useAnimatedCounter(
  end: number,
  duration: number = 1200,
  start: number = 0,
  enabled: boolean = true
) {
  const [value, setValue] = useState(start);

  useEffect(() => {
    if (!enabled) {
      setValue(end);
      return;
    }

    let startTime: number | null = null;
    let rafId: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);

      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(start + (end - start) * eased));

      if (progress < 1) {
        rafId = requestAnimationFrame(animate);
      }
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [end, duration, start, enabled]);

  return value;
}
