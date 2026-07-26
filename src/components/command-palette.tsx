"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Command, ArrowRight } from "lucide-react";
import { useCommandPalette } from "@/hooks/use-command-palette";
import { commandItems } from "@/lib/dummy-data";
import { useRouter } from "next/navigation";

export function CommandPalette() {
  const { isOpen, close } = useCommandPalette();
  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const filtered = commandItems.filter((item) =>
    item.label.toLowerCase().includes(query.toLowerCase())
  );

  const grouped = filtered.reduce<Record<string, typeof commandItems>>((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  useEffect(() => {
    if (isOpen) {
      setQuery("");
      setSelectedIdx(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIdx((p) => Math.min(p + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIdx((p) => Math.max(p - 1, 0));
    } else if (e.key === "Enter" && filtered[selectedIdx]) {
      const item = filtered[selectedIdx];
      if (item.category === "Navigation") {
        const path = item.label.replace("Go to ", "").toLowerCase();
        router.push(path === "dashboard" ? "/" : `/${path}`);
      }
      close();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[var(--overlay)] backdrop-blur-sm"
            onClick={close}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[540px] mx-4 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-[var(--radius-xl)] shadow-elevated overflow-hidden"
            role="dialog"
            aria-label="Command palette"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-4 border-b border-[var(--border-color)]">
              <Search size={18} className="text-[var(--text-tertiary)] shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => { setQuery(e.target.value); setSelectedIdx(0); }}
                onKeyDown={handleKeyDown}
                placeholder="Type a command or search..."
                className="flex-1 py-4 text-[15px] bg-transparent text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none"
              />
              <kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-hover)] border border-[var(--border-color)] text-[10px] text-[var(--text-tertiary)] font-medium">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-[320px] overflow-y-auto py-2">
              {Object.entries(grouped).length === 0 ? (
                <div className="px-4 py-8 text-center">
                  <p className="text-[13px] text-[var(--text-tertiary)]">No results found</p>
                </div>
              ) : (
                Object.entries(grouped).map(([category, items]) => (
                  <div key={category}>
                    <p className="px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">
                      {category}
                    </p>
                    {items.map((item) => {
                      const globalIdx = filtered.indexOf(item);
                      return (
                        <button
                          key={item.id}
                          onMouseEnter={() => setSelectedIdx(globalIdx)}
                          onClick={() => { close(); }}
                          className={`
                            w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors
                            ${globalIdx === selectedIdx ? "bg-[var(--bg-hover)]" : ""}
                          `}
                        >
                          <span className="text-[var(--text-tertiary)]">
                            <ArrowRight size={14} />
                          </span>
                          <span className="flex-1 text-[13.5px] text-[var(--text-primary)]">
                            {item.label}
                          </span>
                          {item.shortcut && (
                            <kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-hover)] text-[10px] text-[var(--text-tertiary)] font-medium">
                              {item.shortcut}
                            </kbd>
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between px-4 py-2.5 border-t border-[var(--border-color)] bg-[var(--bg-hover)]/50">
              <div className="flex items-center gap-3 text-[11px] text-[var(--text-tertiary)]">
                <span className="flex items-center gap-1">
                  <kbd className="px-1 py-0.5 rounded bg-[var(--bg-card)] border border-[var(--border-color)] text-[9px]">↑↓</kbd>
                  Navigate
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="px-1 py-0.5 rounded bg-[var(--bg-card)] border border-[var(--border-color)] text-[9px]">↵</kbd>
                  Select
                </span>
              </div>
              <span className="flex items-center gap-1 text-[11px] text-[var(--text-tertiary)]">
                <Command size={10} />
                AuraFlow
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
