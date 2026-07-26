"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  FileText, Plus, Search, Download, Send, Eye,
  MoreHorizontal, DollarSign, Clock, CheckCircle, XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Pagination } from "@/components/ui/pagination";
import { Dropdown } from "@/components/ui/dropdown";

const invoices = [
  { id: "INV-001", client: "Acme Corp", initials: "AC", amount: 12500, status: "Paid", date: "Jul 15, 2026", dueDate: "Aug 15, 2026", items: 4 },
  { id: "INV-002", client: "TechStart Inc", initials: "TI", amount: 8750, status: "Pending", date: "Jul 18, 2026", dueDate: "Aug 18, 2026", items: 3 },
  { id: "INV-003", client: "GlobalMedia", initials: "GM", amount: 23000, status: "Paid", date: "Jul 10, 2026", dueDate: "Aug 10, 2026", items: 7 },
  { id: "INV-004", client: "DataFlow Systems", initials: "DS", amount: 5400, status: "Overdue", date: "Jun 20, 2026", dueDate: "Jul 20, 2026", items: 2 },
  { id: "INV-005", client: "CloudNine SaaS", initials: "CN", amount: 16800, status: "Draft", date: "Jul 22, 2026", dueDate: "Aug 22, 2026", items: 5 },
  { id: "INV-006", client: "PixelPerfect Design", initials: "PP", amount: 9200, status: "Pending", date: "Jul 20, 2026", dueDate: "Aug 20, 2026", items: 3 },
  { id: "INV-007", client: "Quantum Analytics", initials: "QA", amount: 31500, status: "Paid", date: "Jul 5, 2026", dueDate: "Aug 5, 2026", items: 8 },
  { id: "INV-008", client: "NovaTech Solutions", initials: "NT", amount: 7650, status: "Pending", date: "Jul 23, 2026", dueDate: "Aug 23, 2026", items: 4 },
];

const statusVariant: Record<string, "success" | "warning" | "danger" | "info"> = {
  Paid: "success", Pending: "warning", Overdue: "danger", Draft: "info",
};

const statusIcons: Record<string, typeof CheckCircle> = {
  Paid: CheckCircle, Pending: Clock, Overdue: XCircle, Draft: FileText,
};

export default function InvoicesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filtered = invoices.filter((inv) =>
    inv.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
    inv.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalPaid = invoices.filter((i) => i.status === "Paid").reduce((s, i) => s + i.amount, 0);
  const totalPending = invoices.filter((i) => i.status === "Pending").reduce((s, i) => s + i.amount, 0);
  const totalOverdue = invoices.filter((i) => i.status === "Overdue").reduce((s, i) => s + i.amount, 0);

  const summaryCards = [
    { label: "Total Paid", value: totalPaid, icon: CheckCircle, color: "text-green-600", bg: "bg-success-light" },
    { label: "Pending", value: totalPending, icon: Clock, color: "text-amber-600", bg: "bg-warning-light" },
    { label: "Overdue", value: totalOverdue, icon: XCircle, color: "text-red-600", bg: "bg-danger-light" },
  ];

  return (
    <div className="px-4 lg:px-6 py-6 max-w-[1600px] mx-auto space-y-6">
      <div>
        <Breadcrumb items={[{ label: "Dashboard", href: "/" }, { label: "Invoices" }]} />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-4">
          <div>
            <h1 className="text-[24px] font-bold text-[var(--text-primary)] tracking-tight">Invoices</h1>
            <p className="text-[14px] text-[var(--text-secondary)] mt-0.5">Create and manage client invoices</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" icon={<Download size={14} />}>Export</Button>
            <Button size="sm" icon={<Plus size={14} />}>New Invoice</Button>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {summaryCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <motion.div key={card.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="card-base p-5 flex items-center gap-4">
              <div className={`w-10 h-10 rounded-[var(--radius-md)] ${card.bg} ${card.color} flex items-center justify-center`}>
                <Icon size={20} />
              </div>
              <div>
                <p className="text-[12px] text-[var(--text-secondary)]">{card.label}</p>
                <p className="text-[20px] font-bold text-[var(--text-primary)]">${card.value.toLocaleString()}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Search */}
      <div className="card-base p-4">
        <Input placeholder="Search invoices..." icon={<Search size={15} />} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
      </div>

      {/* Table */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card-base overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="border-b border-[var(--border-color)] bg-[var(--bg-hover)]/50">
                {["Invoice", "Client", "Amount", "Status", "Date", "Due Date", ""].map((h) => (
                  <th key={h} className="text-left px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((inv, i) => {
                const StatusIcon = statusIcons[inv.status];
                return (
                  <motion.tr key={inv.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }} className="border-b border-[var(--border-light)] hover:bg-[var(--bg-hover)] transition-colors">
                    <td className="px-5 py-3 text-[13px] font-mono font-medium text-primary">{inv.id}</td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2.5">
                        <Avatar name={inv.client} initials={inv.initials} size="xs" />
                        <span className="text-[13px] text-[var(--text-primary)]">{inv.client}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-[13px] font-semibold text-[var(--text-primary)]">${inv.amount.toLocaleString()}</td>
                    <td className="px-5 py-3"><Badge variant={statusVariant[inv.status]} dot>{inv.status}</Badge></td>
                    <td className="px-5 py-3 text-[13px] text-[var(--text-secondary)]">{inv.date}</td>
                    <td className="px-5 py-3 text-[13px] text-[var(--text-secondary)]">{inv.dueDate}</td>
                    <td className="px-5 py-3">
                      <Dropdown
                        trigger={<button className="p-1.5 rounded text-[var(--text-tertiary)] hover:bg-[var(--bg-hover)] transition-colors"><MoreHorizontal size={16} /></button>}
                        items={[
                          { id: "view", label: "View Invoice", icon: <Eye size={14} /> },
                          { id: "send", label: "Send to Client", icon: <Send size={14} /> },
                          { id: "download", label: "Download PDF", icon: <Download size={14} /> },
                        ]}
                      />
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between px-5 py-3 border-t border-[var(--border-color)]">
          <p className="text-[12px] text-[var(--text-tertiary)]">{filtered.length} invoices</p>
          <Pagination currentPage={currentPage} totalPages={1} onPageChange={setCurrentPage} />
        </div>
      </motion.div>
    </div>
  );
}
