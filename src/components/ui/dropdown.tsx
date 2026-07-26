"use client";

import { useState, useRef, useEffect, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface DropdownItem {
  id: string;
  label: string;
  icon?: ReactNode;
  danger?: boolean;
  divider?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

interface DropdownProps {
  trigger: ReactNode;
  items: DropdownItem[];
  align?: "left" | "right";
  width?: number;
  className?: string;
}

export function Dropdown({
  trigger,
  items,
  align = "right",
  width = 200,
  className = "",
}: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className={`relative inline-flex ${className}`}>
      <div onClick={() => setIsOpen(!isOpen)} className="cursor-pointer">
        {trigger}
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className={`
              absolute top-full mt-1.5 z-50
              bg-[var(--bg-card)] border border-[var(--border-color)]
              rounded-[var(--radius-md)] shadow-lg
              py-1 overflow-hidden
              ${align === "right" ? "right-0" : "left-0"}
            `}
            style={{ width }}
          >
            {items.map((item) => {
              if (item.divider) {
                return (
                  <div
                    key={item.id}
                    className="h-px bg-[var(--border-color)] my-1"
                  />
                );
              }
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    if (!item.disabled) {
                      item.onClick?.();
                      setIsOpen(false);
                    }
                  }}
                  disabled={item.disabled}
                  className={`
                    w-full flex items-center gap-2.5 px-3 py-2 text-[13px]
                    transition-colors text-left
                    ${item.disabled ? "opacity-40 cursor-not-allowed" : "cursor-pointer"}
                    ${item.danger
                      ? "text-danger hover:bg-danger-light"
                      : "text-[var(--text-primary)] hover:bg-[var(--bg-hover)]"
                    }
                  `}
                >
                  {item.icon && (
                    <span className={item.danger ? "text-danger" : "text-[var(--text-tertiary)]"}>
                      {item.icon}
                    </span>
                  )}
                  {item.label}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
