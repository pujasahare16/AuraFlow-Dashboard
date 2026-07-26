"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { calendarEvents } from "@/lib/dummy-data";

export function CalendarWidget() {
  const [currentDate] = useState(new Date());
  const today = currentDate.getDate();
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const monthName = currentDate.toLocaleString("default", { month: "long" });

  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const blanks = Array.from({ length: firstDayOfMonth }, (_, i) => i);

  return (
    <div className="card-base p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">
          {monthName} {year}
        </h3>
        <div className="flex items-center gap-1">
          <button className="p-1.5 rounded-[var(--radius-xs)] text-[var(--text-tertiary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-secondary)] transition-colors" aria-label="Previous month">
            <ChevronLeft size={14} />
          </button>
          <button className="p-1.5 rounded-[var(--radius-xs)] text-[var(--text-tertiary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-secondary)] transition-colors" aria-label="Next month">
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 gap-0 mb-1">
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
          <div key={d} className="text-center text-[11px] font-medium text-[var(--text-tertiary)] py-1.5">
            {d}
          </div>
        ))}
      </div>

      {/* Days grid */}
      <div className="grid grid-cols-7 gap-0">
        {blanks.map((b) => (
          <div key={`blank-${b}`} className="h-9" />
        ))}
        {days.map((day) => {
          const events = calendarEvents[day];
          const isToday = day === today;

          return (
            <button
              key={day}
              className={`
                h-9 flex flex-col items-center justify-center rounded-[var(--radius-sm)]
                text-[12.5px] font-medium transition-colors relative
                ${isToday
                  ? "bg-primary text-white"
                  : "text-[var(--text-primary)] hover:bg-[var(--bg-hover)]"
                }
              `}
            >
              {day}
              {events && (
                <div className="flex gap-0.5 absolute bottom-0.5">
                  {events.slice(0, 3).map((ev, i) => (
                    <span
                      key={i}
                      className="w-1 h-1 rounded-full"
                      style={{ backgroundColor: isToday ? "#FFFFFF" : ev.color }}
                    />
                  ))}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
