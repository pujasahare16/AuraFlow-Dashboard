"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckSquare, Plus, Search, Filter, Calendar,
  Circle, CheckCircle, Clock, AlertTriangle, Flag,
  GripVertical, MoreHorizontal,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Breadcrumb } from "@/components/ui/breadcrumb";

const tasks = [
  { id: 1, title: "Design new landing page hero section", status: "In Progress", priority: "High", assignee: { name: "Sarah Chen", initials: "SC" }, project: "Website Redesign", dueDate: "Jul 28", tags: ["Design", "UI"] },
  { id: 2, title: "Implement user authentication flow", status: "In Progress", priority: "Critical", assignee: { name: "Marcus Johnson", initials: "MJ" }, project: "Mobile App v2.0", dueDate: "Jul 30", tags: ["Backend", "Security"] },
  { id: 3, title: "Write API documentation for v3", status: "Todo", priority: "Medium", assignee: { name: "Emily Nakamura", initials: "EN" }, project: "API Integration Hub", dueDate: "Aug 2", tags: ["Docs"] },
  { id: 4, title: "Set up CI/CD pipeline for staging", status: "Completed", priority: "High", assignee: { name: "Priya Sharma", initials: "PS" }, project: "Mobile App v2.0", dueDate: "Jul 25", tags: ["DevOps"] },
  { id: 5, title: "Create onboarding email sequence", status: "Todo", priority: "Low", assignee: { name: "Lisa Patel", initials: "LP" }, project: "Customer Portal", dueDate: "Aug 5", tags: ["Marketing"] },
  { id: 6, title: "Fix responsive layout issues on tablet", status: "In Progress", priority: "Medium", assignee: { name: "Tom Eriksson", initials: "TE" }, project: "Website Redesign", dueDate: "Jul 29", tags: ["Bug", "UI"] },
  { id: 7, title: "Review and approve Q3 budget proposal", status: "Todo", priority: "High", assignee: { name: "James Wilson", initials: "JW" }, project: "General", dueDate: "Jul 31", tags: ["Finance"] },
  { id: 8, title: "Optimize database query performance", status: "In Progress", priority: "Critical", assignee: { name: "Priya Sharma", initials: "PS" }, project: "Analytics Dashboard", dueDate: "Jul 28", tags: ["Backend", "Performance"] },
  { id: 9, title: "Create social media content calendar", status: "Completed", priority: "Low", assignee: { name: "Ana Rodriguez", initials: "AR" }, project: "General", dueDate: "Jul 22", tags: ["Marketing"] },
  { id: 10, title: "Update privacy policy page", status: "Completed", priority: "Medium", assignee: { name: "David Okafor", initials: "DO" }, project: "Security Audit", dueDate: "Jul 20", tags: ["Legal"] },
];

const statusConfig: Record<string, { icon: typeof Circle; color: string; bg: string }> = {
  "Todo": { icon: Circle, color: "text-[var(--text-tertiary)]", bg: "" },
  "In Progress": { icon: Clock, color: "text-primary", bg: "bg-primary-50" },
  "Completed": { icon: CheckCircle, color: "text-green-600", bg: "bg-success-light" },
};

const priorityConfig: Record<string, { color: string; label: string }> = {
  "Critical": { color: "text-red-600", label: "Critical" },
  "High": { color: "text-amber-600", label: "High" },
  "Medium": { color: "text-blue-600", label: "Medium" },
  "Low": { color: "text-[var(--text-tertiary)]", label: "Low" },
};

export default function TasksPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filtered = tasks.filter((t) => {
    const matchSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchStatus = statusFilter === "All" || t.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const grouped = {
    "Todo": filtered.filter((t) => t.status === "Todo"),
    "In Progress": filtered.filter((t) => t.status === "In Progress"),
    "Completed": filtered.filter((t) => t.status === "Completed"),
  };

  return (
    <div className="px-4 lg:px-6 py-6 max-w-[1600px] mx-auto space-y-6">
      <div>
        <Breadcrumb items={[{ label: "Dashboard", href: "/" }, { label: "Tasks" }]} />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-4">
          <div>
            <h1 className="text-[24px] font-bold text-[var(--text-primary)] tracking-tight">Tasks</h1>
            <p className="text-[14px] text-[var(--text-secondary)] mt-0.5">Track and manage your team&apos;s tasks</p>
          </div>
          <Button size="sm" icon={<Plus size={14} />}>Add Task</Button>
        </div>
      </div>

      {/* Filters */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="card-base p-4 flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <div className="flex-1 w-full sm:w-auto">
          <Input placeholder="Search tasks..." icon={<Search size={15} />} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
        </div>
        <div className="flex items-center bg-[var(--bg-hover)] rounded-[var(--radius-md)] p-0.5">
          {["All", "Todo", "In Progress", "Completed"].map((s) => (
            <button key={s} onClick={() => setStatusFilter(s)} className={`px-3 py-1.5 rounded-[var(--radius-sm)] text-[12px] font-medium transition-all ${statusFilter === s ? "bg-[var(--bg-card)] text-[var(--text-primary)] shadow-xs" : "text-[var(--text-secondary)]"}`}>{s}</button>
          ))}
        </div>
      </motion.div>

      {/* Task Groups */}
      {Object.entries(grouped).map(([status, items]) => {
        if (items.length === 0) return null;
        const config = statusConfig[status];
        const StatusIcon = config.icon;

        return (
          <motion.div key={status} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <div className="flex items-center gap-2 mb-3">
              <StatusIcon size={16} className={config.color} />
              <h2 className="text-[14px] font-semibold text-[var(--text-primary)]">{status}</h2>
              <span className="text-[12px] text-[var(--text-tertiary)] bg-[var(--bg-hover)] px-2 py-0.5 rounded-full">{items.length}</span>
            </div>

            <div className="space-y-1.5">
              {items.map((task, i) => (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="card-interactive p-3.5 flex items-center gap-3 group"
                >
                  <GripVertical size={14} className="text-[var(--text-tertiary)] opacity-0 group-hover:opacity-100 transition-opacity shrink-0 cursor-grab" />

                  <button className={`shrink-0 ${task.status === "Completed" ? "text-green-500" : "text-[var(--border-color)] hover:text-primary"} transition-colors`}>
                    {task.status === "Completed" ? <CheckCircle size={18} /> : <Circle size={18} />}
                  </button>

                  <div className="flex-1 min-w-0">
                    <p className={`text-[13.5px] font-medium ${task.status === "Completed" ? "line-through text-[var(--text-tertiary)]" : "text-[var(--text-primary)]"}`}>{task.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[11px] text-[var(--text-tertiary)]">{task.project}</span>
                      {task.tags.map((tag) => (
                        <span key={tag} className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--bg-hover)] text-[var(--text-tertiary)] font-medium">{tag}</span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <Flag size={13} className={priorityConfig[task.priority].color} />
                    <span className="text-[11px] text-[var(--text-tertiary)] flex items-center gap-1"><Calendar size={11} />{task.dueDate}</span>
                    <Avatar name={task.assignee.name} initials={task.assignee.initials} size="xs" />
                    <button className="p-1 rounded text-[var(--text-tertiary)] hover:bg-[var(--bg-hover)] opacity-0 group-hover:opacity-100 transition-all">
                      <MoreHorizontal size={14} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
