"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, Bell, MessageSquare, Plus, Menu,
  User, Settings, LogOut, ChevronDown, Command,
} from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useSidebar } from "@/context/sidebar-context";
import { currentUser, notifications } from "@/lib/dummy-data";

export function TopNav() {
  const { toggleMobile } = useSidebar();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header className="sticky top-0 z-20 bg-[var(--bg)]/80 backdrop-blur-md border-b border-[var(--border-color)]">
      <div className="flex items-center justify-between h-16 px-4 lg:px-6">
        {/* Left */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleMobile}
            className="lg:hidden p-2 rounded-[var(--radius-sm)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] transition-colors"
            aria-label="Toggle sidebar"
          >
            <Menu size={20} />
          </button>

          {/* Search Bar */}
          <div className="hidden sm:flex items-center gap-2 bg-[var(--bg-hover)] rounded-[var(--radius-md)] px-3 py-2 w-[280px] lg:w-[360px] cursor-pointer hover:bg-[var(--bg-input)] hover:ring-1 hover:ring-[var(--border-color)] transition-all group">
            <Search size={15} className="text-[var(--text-tertiary)] group-hover:text-[var(--text-secondary)]" />
            <span className="text-[13px] text-[var(--text-tertiary)] flex-1">Search anything...</span>
            <kbd className="hidden lg:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-[var(--bg-card)] border border-[var(--border-color)] text-[10px] text-[var(--text-tertiary)] font-medium">
              <Command size={10} />K
            </kbd>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-1">
          {/* Quick Create */}
          <button className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary text-white text-[13px] font-medium rounded-[var(--radius-md)] hover:bg-primary-dark transition-colors shadow-sm hover:shadow-glow-primary">
            <Plus size={14} />
            <span className="hidden md:inline">Create</span>
          </button>

          {/* Messages */}
          <button className="relative p-2 rounded-[var(--radius-sm)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] transition-colors" aria-label="Messages">
            <MessageSquare size={18} />
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => { setShowNotifications(!showNotifications); setShowProfile(false); }}
              className="relative p-2 rounded-[var(--radius-sm)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] transition-colors"
              aria-label={`Notifications, ${unreadCount} unread`}
            >
              <Bell size={18} />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-danger text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute right-0 top-full mt-2 w-[360px] bg-[var(--bg-card)] border border-[var(--border-color)] rounded-[var(--radius-lg)] shadow-elevated overflow-hidden"
                >
                  <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border-color)]">
                    <h3 className="text-[14px] font-semibold text-[var(--text-primary)]">Notifications</h3>
                    <button className="text-[12px] text-primary font-medium hover:underline">Mark all read</button>
                  </div>
                  <div className="max-h-[360px] overflow-y-auto">
                    {notifications.map((notif) => (
                      <div
                        key={notif.id}
                        className={`flex items-start gap-3 px-4 py-3 hover:bg-[var(--bg-hover)] transition-colors cursor-pointer ${!notif.read ? "bg-primary-50/30" : ""}`}
                      >
                        <div className={`
                          w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5
                          ${notif.type === "success" ? "bg-success-light text-green-600" :
                            notif.type === "warning" ? "bg-warning-light text-amber-600" :
                            notif.type === "error" ? "bg-danger-light text-red-600" :
                            "bg-info-light text-blue-600"
                          }
                        `}>
                          <Bell size={14} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[13px] font-medium text-[var(--text-primary)]">{notif.title}</p>
                          <p className="text-[12px] text-[var(--text-secondary)] truncate">{notif.message}</p>
                          <p className="text-[11px] text-[var(--text-tertiary)] mt-0.5">{notif.time}</p>
                        </div>
                        {!notif.read && <span className="w-2 h-2 rounded-full bg-primary shrink-0 mt-2" />}
                      </div>
                    ))}
                  </div>
                  <div className="px-4 py-2.5 border-t border-[var(--border-color)]">
                    <button className="w-full text-center text-[12px] text-primary font-medium hover:underline">
                      View all notifications
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Divider */}
          <div className="w-px h-6 bg-[var(--border-color)] mx-2 hidden sm:block" />

          {/* Profile */}
          <div className="relative">
            <button
              onClick={() => { setShowProfile(!showProfile); setShowNotifications(false); }}
              className="flex items-center gap-2 p-1.5 rounded-[var(--radius-md)] hover:bg-[var(--bg-hover)] transition-colors"
              aria-label="User menu"
            >
              <Avatar name={currentUser.name} initials={currentUser.initials} size="sm" status="online" />
              <div className="hidden md:block text-left">
                <p className="text-[13px] font-medium text-[var(--text-primary)] leading-tight">{currentUser.name}</p>
                <p className="text-[11px] text-[var(--text-tertiary)] leading-tight">{currentUser.role}</p>
              </div>
              <ChevronDown size={14} className="hidden md:block text-[var(--text-tertiary)]" />
            </button>

            <AnimatePresence>
              {showProfile && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute right-0 top-full mt-2 w-[220px] bg-[var(--bg-card)] border border-[var(--border-color)] rounded-[var(--radius-md)] shadow-elevated overflow-hidden"
                >
                  <div className="px-3 py-3 border-b border-[var(--border-color)]">
                    <p className="text-[13px] font-semibold text-[var(--text-primary)]">{currentUser.name}</p>
                    <p className="text-[12px] text-[var(--text-tertiary)]">{currentUser.email}</p>
                  </div>
                  <div className="py-1">
                    {[
                      { icon: User, label: "Profile", href: "/settings" },
                      { icon: Settings, label: "Settings", href: "/settings" },
                    ].map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        className="flex items-center gap-2.5 px-3 py-2 text-[13px] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] transition-colors"
                      >
                        <item.icon size={15} className="text-[var(--text-tertiary)]" />
                        {item.label}
                      </a>
                    ))}
                  </div>
                  <div className="border-t border-[var(--border-color)] py-1">
                    <button className="flex items-center gap-2.5 px-3 py-2 text-[13px] text-danger hover:bg-danger-light w-full transition-colors">
                      <LogOut size={15} />
                      Sign out
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
}
