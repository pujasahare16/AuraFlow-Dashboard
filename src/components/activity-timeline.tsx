"use client";

import { motion } from "framer-motion";
import { Avatar } from "@/components/ui/avatar";
import {
  Rocket, Pencil, Trash2, MessageCircle, GitBranch, Eye,
} from "lucide-react";
import type { Activity } from "@/lib/dummy-data";

const typeIcons: Record<Activity["type"], typeof Rocket> = {
  deploy: Rocket,
  create: Pencil,
  update: GitBranch,
  delete: Trash2,
  comment: MessageCircle,
  review: Eye,
};

const typeColors: Record<Activity["type"], string> = {
  deploy: "bg-success-light text-green-600",
  create: "bg-primary-50 text-primary",
  update: "bg-info-light text-blue-600",
  delete: "bg-danger-light text-red-600",
  comment: "bg-warning-light text-amber-600",
  review: "bg-purple-50 text-secondary",
};

interface ActivityTimelineProps {
  activities: Activity[];
  maxItems?: number;
}

export function ActivityTimeline({ activities, maxItems }: ActivityTimelineProps) {
  const items = maxItems ? activities.slice(0, maxItems) : activities;

  return (
    <div className="space-y-0" role="list" aria-label="Activity timeline">
      {items.map((activity, idx) => {
        const Icon = typeIcons[activity.type];
        return (
          <motion.div
            key={activity.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.08 }}
            className="flex gap-3 relative py-3"
            role="listitem"
          >
            {/* Timeline line */}
            {idx < items.length - 1 && (
              <div className="absolute left-[15px] top-[44px] bottom-0 w-px bg-[var(--border-color)]" />
            )}

            {/* Icon */}
            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${typeColors[activity.type]}`}>
              <Icon size={14} />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <p className="text-[13px] text-[var(--text-primary)]">
                <span className="font-semibold">{activity.user}</span>
                {" "}
                <span className="text-[var(--text-secondary)]">{activity.action}</span>
                {" "}
                <span className="font-medium">{activity.target}</span>
              </p>
              <p className="text-[11px] text-[var(--text-tertiary)] mt-0.5">{activity.time}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
