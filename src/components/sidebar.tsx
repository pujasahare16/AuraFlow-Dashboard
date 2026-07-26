"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, BarChart3, Users, FolderKanban,
  CheckSquare, FileText, MessageSquare, PieChart,
  Settings, HelpCircle, LogOut, ChevronsLeft, Moon, Sun, X,
} from "lucide-react";
import { useSidebar } from "@/context/sidebar-context";
import { useTheme } from "@/context/theme-context";
import { Tooltip } from "@/components/ui/tooltip";

const navSections = [
  {
    label: "Main",
    items: [
      { label: "Dashboard", href: "/", icon: LayoutDashboard },
      { label: "Analytics", href: "/analytics", icon: BarChart3 },
      { label: "Users", href: "/users", icon: Users },
    ],
  },
  {
    label: "Management",
    items: [
      { label: "Projects", href: "/projects", icon: FolderKanban },
      { label: "Tasks", href: "/tasks", icon: CheckSquare },
      { label: "Invoices", href: "/invoices", icon: FileText },
      { label: "Messages", href: "/messages", icon: MessageSquare, badge: 3 },
    ],
  },
  {
    label: "Other",
    items: [
      { label: "Reports", href: "/reports", icon: PieChart },
      { label: "Settings", href: "/settings", icon: Settings },
      { label: "Help", href: "/help", icon: HelpCircle },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const { collapsed, mobileOpen, toggleCollapsed, closeMobile } = useSidebar();
  const { theme, toggleTheme } = useTheme();

  const sidebarContent = (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className={`flex items-center h-16 px-4 shrink-0 ${collapsed ? "justify-center" : "gap-3"}`}>
        <div className="w-8 h-8 rounded-[var(--radius-md)] bg-gradient-to-br from-primary to-secondary flex items-center justify-center shrink-0">
          <span className="text-white font-bold text-[14px]">A</span>
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              exit={{ opacity: 0, width: 0 }}
              className="text-[16px] font-bold text-[var(--text-primary)] whitespace-nowrap overflow-hidden"
            >
              AuraFlow
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Nav Items */}
      <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-6" aria-label="Main navigation">
        {navSections.map((section) => (
          <div key={section.label}>
            <AnimatePresence>
              {!collapsed && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-tertiary)] px-3 mb-1.5"
                >
                  {section.label}
                </motion.p>
              )}
            </AnimatePresence>
            <div className="space-y-0.5">
              {section.items.map((item) => {
                const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
                const Icon = item.icon;
                const content = (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMobile}
                    className={`
                      group relative flex items-center gap-3 rounded-[var(--radius-md)] transition-all duration-200
                      ${collapsed ? "justify-center px-2 py-2.5" : "px-3 py-2.5"}
                      ${isActive
                        ? "bg-[var(--bg-active)] text-primary font-medium"
                        : "text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
                      }
                    `}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="sidebar-active"
                        className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-primary rounded-r-full"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                      />
                    )}
                    <Icon size={18} className={`shrink-0 ${isActive ? "text-primary" : "text-[var(--text-tertiary)] group-hover:text-[var(--text-secondary)]"}`} />
                    <AnimatePresence>
                      {!collapsed && (
                        <motion.span
                          initial={{ opacity: 0, width: 0 }}
                          animate={{ opacity: 1, width: "auto" }}
                          exit={{ opacity: 0, width: 0 }}
                          className="text-[13.5px] whitespace-nowrap overflow-hidden flex-1"
                        >
                          {item.label}
                        </motion.span>
                      )}
                    </AnimatePresence>
                    {!collapsed && "badge" in item && item.badge && (
                      <span className="bg-primary text-white text-[10px] font-semibold rounded-full w-5 h-5 flex items-center justify-center">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );

                return collapsed ? (
                  <Tooltip key={item.href} content={item.label} position="right">
                    {content}
                  </Tooltip>
                ) : (
                  <div key={item.href}>{content}</div>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom Controls */}
      <div className="shrink-0 border-t border-[var(--border-color)] p-3 space-y-1">
        <button
          onClick={toggleTheme}
          className={`
            flex items-center gap-3 w-full rounded-[var(--radius-md)] text-[var(--text-secondary)]
            hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] transition-all duration-200
            ${collapsed ? "justify-center px-2 py-2.5" : "px-3 py-2.5"}
          `}
          aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
        >
          {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-[13.5px] whitespace-nowrap"
              >
                {theme === "light" ? "Dark Mode" : "Light Mode"}
              </motion.span>
            )}
          </AnimatePresence>
        </button>

        <button
          className={`
            flex items-center gap-3 w-full rounded-[var(--radius-md)] text-[var(--text-secondary)]
            hover:bg-danger-light hover:text-danger transition-all duration-200
            ${collapsed ? "justify-center px-2 py-2.5" : "px-3 py-2.5"}
          `}
          aria-label="Logout"
        >
          <LogOut size={18} />
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-[13.5px] whitespace-nowrap"
              >
                Logout
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* Collapse toggle (desktop only) */}
      <div className="hidden lg:flex shrink-0 border-t border-[var(--border-color)] p-3">
        <button
          onClick={toggleCollapsed}
          className="flex items-center justify-center w-full py-1.5 rounded-[var(--radius-sm)] text-[var(--text-tertiary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-secondary)] transition-colors"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <motion.div animate={{ rotate: collapsed ? 180 : 0 }} transition={{ duration: 0.3 }}>
            <ChevronsLeft size={16} />
          </motion.div>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.aside
        animate={{ width: collapsed ? 72 : 256 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="hidden lg:flex flex-col h-screen sticky top-0 bg-[var(--bg-sidebar)] border-r border-[var(--border-color)] shrink-0 overflow-hidden z-30"
        aria-label="Sidebar"
      >
        {sidebarContent}
      </motion.aside>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-[var(--overlay)] z-40 lg:hidden"
              onClick={closeMobile}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="fixed inset-y-0 left-0 w-[280px] bg-[var(--bg-sidebar)] border-r border-[var(--border-color)] z-50 lg:hidden overflow-hidden"
            >
              <button
                onClick={closeMobile}
                className="absolute top-4 right-4 p-1.5 rounded-[var(--radius-sm)] text-[var(--text-tertiary)] hover:bg-[var(--bg-hover)] z-10"
                aria-label="Close sidebar"
              >
                <X size={16} />
              </button>
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
