"use client";

import { motion } from "framer-motion";
import {
  PieChart as PieIcon, Download, Calendar, FileText,
  TrendingUp, Users, DollarSign, BarChart3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Breadcrumb } from "@/components/ui/breadcrumb";

const reports = [
  { id: 1, name: "Monthly Revenue Report", description: "Complete financial summary for July 2026", type: "Financial", icon: DollarSign, date: "Jul 25, 2026", status: "Ready", color: "#22C55E" },
  { id: 2, name: "User Growth Analysis", description: "User acquisition, retention, and churn metrics", type: "Analytics", icon: Users, date: "Jul 24, 2026", status: "Ready", color: "#5B6CFF" },
  { id: 3, name: "Quarterly Performance", description: "Q2 team performance and KPI tracking", type: "Performance", icon: TrendingUp, date: "Jul 20, 2026", status: "Ready", color: "#8B5CF6" },
  { id: 4, name: "Marketing Campaign ROI", description: "ROI analysis for all active marketing campaigns", type: "Marketing", icon: BarChart3, date: "Jul 22, 2026", status: "Generating", color: "#F59E0B" },
  { id: 5, name: "Customer Satisfaction Survey", description: "NPS scores and customer feedback summary", type: "Customer", icon: Users, date: "Jul 18, 2026", status: "Ready", color: "#00C2A8" },
  { id: 6, name: "Infrastructure Cost Report", description: "Cloud services and infrastructure spending breakdown", type: "Financial", icon: DollarSign, date: "Jul 15, 2026", status: "Ready", color: "#22C55E" },
];

const statusVariant: Record<string, "success" | "warning"> = {
  Ready: "success", Generating: "warning",
};

export default function ReportsPage() {
  return (
    <div className="px-4 lg:px-6 py-6 max-w-[1600px] mx-auto space-y-6">
      <div>
        <Breadcrumb items={[{ label: "Dashboard", href: "/" }, { label: "Reports" }]} />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-4">
          <div>
            <h1 className="text-[24px] font-bold text-[var(--text-primary)] tracking-tight">Reports</h1>
            <p className="text-[14px] text-[var(--text-secondary)] mt-0.5">View and download generated reports</p>
          </div>
          <Button size="sm" icon={<FileText size={14} />}>Generate Report</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {reports.map((report, i) => {
          const Icon = report.icon;
          return (
            <motion.div
              key={report.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="card-interactive p-5 group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-[var(--radius-md)] flex items-center justify-center" style={{ background: `${report.color}15`, color: report.color }}>
                  <Icon size={20} />
                </div>
                <Badge variant={statusVariant[report.status]} dot>{report.status}</Badge>
              </div>

              <h3 className="text-[15px] font-semibold text-[var(--text-primary)] mb-1 group-hover:text-primary transition-colors">{report.name}</h3>
              <p className="text-[13px] text-[var(--text-secondary)] mb-4 line-clamp-2">{report.description}</p>

              <div className="flex items-center justify-between pt-3 border-t border-[var(--border-light)]">
                <div className="flex items-center gap-1.5 text-[11px] text-[var(--text-tertiary)]">
                  <Calendar size={12} />
                  {report.date}
                </div>
                <Button variant="ghost" size="sm" icon={<Download size={13} />} disabled={report.status !== "Ready"}>
                  Download
                </Button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
