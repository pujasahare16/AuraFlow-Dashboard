"use client";

import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";

interface Tab {
  id: string;
  label: string;
  icon?: ReactNode;
  count?: number;
}

interface TabsProps {
  tabs: Tab[];
  activeTab: string;
  onChange: (id: string) => void;
  variant?: "underline" | "pills" | "enclosed";
  size?: "sm" | "md";
  className?: string;
}

export function Tabs({
  tabs,
  activeTab,
  onChange,
  variant = "underline",
  size = "md",
  className = "",
}: TabsProps) {
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);

  if (variant === "pills") {
    return (
      <div
        className={`inline-flex items-center gap-1 bg-[var(--bg-hover)] p-1 rounded-[var(--radius-md)] ${className}`}
        role="tablist"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => onChange(tab.id)}
            className={`
              relative ${size === "sm" ? "px-3 py-1.5 text-[12px]" : "px-4 py-2 text-[13px]"}
              font-medium rounded-[var(--radius-sm)] transition-colors
              flex items-center gap-1.5
              ${activeTab === tab.id
                ? "text-[var(--text-primary)]"
                : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }
            `}
          >
            {activeTab === tab.id && (
              <motion.div
                layoutId="pill-bg"
                className="absolute inset-0 bg-[var(--bg-card)] rounded-[var(--radius-sm)] shadow-xs"
                transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5">
              {tab.icon}
              {tab.label}
              {tab.count !== undefined && (
                <span className="bg-[var(--bg-hover)] px-1.5 py-0.5 rounded-full text-[10px]">
                  {tab.count}
                </span>
              )}
            </span>
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className={`flex border-b border-[var(--border-color)] ${className}`} role="tablist">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          role="tab"
          aria-selected={activeTab === tab.id}
          onClick={() => onChange(tab.id)}
          onMouseEnter={() => setHoveredTab(tab.id)}
          onMouseLeave={() => setHoveredTab(null)}
          className={`
            relative ${size === "sm" ? "px-3 pb-2.5 text-[12px]" : "px-4 pb-3 text-[13px]"}
            font-medium transition-colors flex items-center gap-1.5 -mb-px
            ${activeTab === tab.id
              ? "text-primary"
              : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }
          `}
        >
          {tab.icon}
          {tab.label}
          {tab.count !== undefined && (
            <span className={`
              px-1.5 py-0.5 rounded-full text-[10px] font-semibold
              ${activeTab === tab.id ? "bg-primary/10 text-primary" : "bg-[var(--bg-hover)] text-[var(--text-tertiary)]"}
            `}>
              {tab.count}
            </span>
          )}
          {activeTab === tab.id && (
            <motion.div
              layoutId="tab-indicator"
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full"
              transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
            />
          )}
          {hoveredTab === tab.id && activeTab !== tab.id && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--border-color)] rounded-full"
            />
          )}
        </button>
      ))}
    </div>
  );
}
