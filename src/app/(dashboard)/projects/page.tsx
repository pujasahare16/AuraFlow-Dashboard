"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  FolderKanban, Plus, Search, MoreHorizontal, Clock,
  CheckCircle, AlertCircle, Users, Calendar, ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Breadcrumb } from "@/components/ui/breadcrumb";

const projects = [
  { id: 1, name: "Website Redesign", description: "Complete overhaul of the marketing website with new brand guidelines", status: "In Progress", priority: "High", progress: 68, members: ["SC", "MJ", "EN"], dueDate: "Aug 15, 2026", tasks: { done: 24, total: 35 }, color: "#5B6CFF" },
  { id: 2, name: "Mobile App v2.0", description: "Major update with new features and performance improvements", status: "In Progress", priority: "Critical", progress: 42, members: ["LP", "JW", "TE"], dueDate: "Sep 20, 2026", tasks: { done: 18, total: 43 }, color: "#8B5CF6" },
  { id: 3, name: "API Integration Hub", description: "Centralized integration platform for third-party services", status: "Planning", priority: "Medium", progress: 15, members: ["PS", "DO"], dueDate: "Oct 1, 2026", tasks: { done: 3, total: 20 }, color: "#00C2A8" },
  { id: 4, name: "Analytics Dashboard", description: "Real-time analytics and reporting for enterprise clients", status: "Completed", priority: "High", progress: 100, members: ["SC", "AR", "MZ"], dueDate: "Jul 10, 2026", tasks: { done: 28, total: 28 }, color: "#22C55E" },
  { id: 5, name: "Customer Portal", description: "Self-service portal for customer account management", status: "In Progress", priority: "Medium", progress: 55, members: ["EN", "RC"], dueDate: "Aug 30, 2026", tasks: { done: 11, total: 20 }, color: "#F59E0B" },
  { id: 6, name: "Security Audit", description: "Comprehensive security review and penetration testing", status: "On Hold", priority: "High", progress: 30, members: ["PS"], dueDate: "Sep 5, 2026", tasks: { done: 6, total: 20 }, color: "#EF4444" },
];

const statusConfig: Record<string, { variant: "success" | "primary" | "warning" | "danger" | "info"; icon: typeof CheckCircle }> = {
  "Completed": { variant: "success", icon: CheckCircle },
  "In Progress": { variant: "primary", icon: Clock },
  "Planning": { variant: "info", icon: AlertCircle },
  "On Hold": { variant: "warning", icon: AlertCircle },
};

const priorityVariant: Record<string, "danger" | "warning" | "primary" | "info"> = {
  Critical: "danger", High: "warning", Medium: "primary", Low: "info",
};

export default function ProjectsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [view, setView] = useState<"grid" | "list">("grid");

  const filtered = projects.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="px-4 lg:px-6 py-6 max-w-[1600px] mx-auto space-y-6">
      <div>
        <Breadcrumb items={[{ label: "Dashboard", href: "/" }, { label: "Projects" }]} />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-4">
          <div>
            <h1 className="text-[24px] font-bold text-[var(--text-primary)] tracking-tight">Projects</h1>
            <p className="text-[14px] text-[var(--text-secondary)] mt-0.5">Manage and track all your team projects</p>
          </div>
          <Button size="sm" icon={<Plus size={14} />}>New Project</Button>
        </div>
      </div>

      {/* Filters */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="card-base p-4 flex items-center gap-3">
        <div className="flex-1">
          <Input placeholder="Search projects..." icon={<Search size={15} />} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
        </div>
        <div className="flex items-center bg-[var(--bg-hover)] rounded-[var(--radius-md)] p-0.5">
          {(["grid", "list"] as const).map((v) => (
            <button key={v} onClick={() => setView(v)} className={`px-3 py-1.5 rounded-[var(--radius-sm)] text-[12px] font-medium transition-all capitalize ${view === v ? "bg-[var(--bg-card)] text-[var(--text-primary)] shadow-xs" : "text-[var(--text-secondary)]"}`}>{v}</button>
          ))}
        </div>
      </motion.div>

      {/* Project Cards Grid */}
      <div className={`grid gap-4 ${view === "grid" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"}`}>
        {filtered.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className="card-interactive p-5 group cursor-pointer"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-3 h-3 rounded-full" style={{ background: project.color }} />
                <h3 className="text-[15px] font-semibold text-[var(--text-primary)] group-hover:text-primary transition-colors">{project.name}</h3>
              </div>
              <button className="p-1 rounded text-[var(--text-tertiary)] hover:bg-[var(--bg-hover)] opacity-0 group-hover:opacity-100 transition-all">
                <MoreHorizontal size={14} />
              </button>
            </div>

            <p className="text-[13px] text-[var(--text-secondary)] mb-4 line-clamp-2">{project.description}</p>

            <div className="flex items-center gap-2 mb-4">
              <Badge variant={statusConfig[project.status]?.variant || "info"} dot>{project.status}</Badge>
              <Badge variant={priorityVariant[project.priority]}>{project.priority}</Badge>
            </div>

            {/* Progress */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] text-[var(--text-tertiary)]">Progress</span>
                <span className="text-[12px] font-semibold text-[var(--text-primary)]">{project.progress}%</span>
              </div>
              <div className="h-1.5 bg-[var(--bg-hover)] rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: project.color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${project.progress}%` }}
                  transition={{ duration: 0.8, delay: 0.3 + i * 0.08 }}
                />
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-3 border-t border-[var(--border-light)]">
              <div className="flex -space-x-1.5">
                {project.members.map((m) => (
                  <Avatar key={m} name={m} initials={m} size="xs" />
                ))}
              </div>
              <div className="flex items-center gap-3 text-[11px] text-[var(--text-tertiary)]">
                <span className="flex items-center gap-1"><CheckCircle size={12} />{project.tasks.done}/{project.tasks.total}</span>
                <span className="flex items-center gap-1"><Calendar size={12} />{project.dueDate}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
