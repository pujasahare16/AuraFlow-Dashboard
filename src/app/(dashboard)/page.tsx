"use client";

import { motion } from "framer-motion";
import {
  DollarSign, Users, TrendingUp, FolderKanban, CheckSquare,
  Wallet, Plus, FileText, Calendar as CalIcon, Video, Phone,
  UserCircle, ArrowUpRight,
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip as RTooltip,
  ResponsiveContainer, Legend,
} from "recharts";
import { StatCard } from "@/components/stat-card";
import { ChartCard } from "@/components/chart-card";
import { ActivityTimeline } from "@/components/activity-timeline";
import { CalendarWidget } from "@/components/calendar-widget";
import { WeatherWidget } from "@/components/weather-widget";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  revenueData, weeklySalesData, trafficSourcesData,
  dashboardStats, activities, meetings, recentOrders, currentUser,
} from "@/lib/dummy-data";

const sparklineRevenue = [18, 22, 19, 27, 31, 28, 35, 32, 38, 41, 39, 45];
const sparklineUsers = [12, 14, 13, 16, 19, 21, 23, 25, 28, 31, 33, 36];

const meetingIcons = { video: Video, "in-person": UserCircle, phone: Phone };

export default function DashboardPage() {
  const now = new Date();
  const hours = now.getHours();
  const greeting = hours < 12 ? "Good morning" : hours < 18 ? "Good afternoon" : "Good evening";
  const dateStr = now.toLocaleDateString("en-US", {
    weekday: "long", month: "long", day: "numeric", year: "numeric",
  });

  const orderStatusColor: Record<string, "success" | "warning" | "primary" | "danger"> = {
    Completed: "success", Processing: "warning", Shipped: "primary", Cancelled: "danger",
  };

  return (
    <div className="px-4 lg:px-6 py-6 space-y-6 max-w-[1600px] mx-auto">
      {/* ─── Welcome Banner ─── */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 card-base p-6 bg-gradient-to-r from-primary/5 via-transparent to-secondary/5"
      >
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-[24px] lg:text-[28px] font-bold text-[var(--text-primary)] tracking-tight">
              {greeting}, {currentUser.name.split(" ")[0]} 👋
            </h1>
          </div>
          <p className="text-[14px] text-[var(--text-secondary)]">{dateStr}</p>

          <div className="flex flex-wrap items-center gap-2 mt-4">
            <Button size="sm" icon={<Plus size={14} />}>New Project</Button>
            <Button size="sm" variant="outline" icon={<FileText size={14} />}>Create Invoice</Button>
            <Button size="sm" variant="ghost" icon={<CalIcon size={14} />}>Schedule Meeting</Button>
          </div>
        </div>

        <div className="flex items-center gap-6 lg:gap-8">
          {/* Productivity Ring */}
          <div className="flex flex-col items-center gap-1.5">
            <div className="relative w-16 h-16">
              <svg viewBox="0 0 64 64" className="w-16 h-16 -rotate-90">
                <circle cx="32" cy="32" r="28" fill="none" stroke="var(--border-color)" strokeWidth="4" />
                <motion.circle
                  cx="32" cy="32" r="28" fill="none" stroke="#5B6CFF" strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 28}
                  initial={{ strokeDashoffset: 2 * Math.PI * 28 }}
                  animate={{ strokeDashoffset: 2 * Math.PI * 28 * (1 - 0.82) }}
                  transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-[14px] font-bold text-[var(--text-primary)]">
                82%
              </span>
            </div>
            <span className="text-[11px] text-[var(--text-tertiary)] font-medium">Productivity</span>
          </div>

          <WeatherWidget />
        </div>
      </motion.div>

      {/* ─── Stat Cards ─── Asymmetric grid: 2 large + 4 smaller */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
        <div className="col-span-2 lg:col-span-2">
          <StatCard
            title="Total Revenue"
            value={dashboardStats.revenue.value}
            change={dashboardStats.revenue.change}
            trend={dashboardStats.revenue.trend}
            prefix="$"
            icon={DollarSign}
            iconColor="text-emerald-600"
            iconBg="bg-emerald-50"
            sparkline={sparklineRevenue}
            size="large"
            delay={0.05}
          />
        </div>
        <div className="col-span-2 lg:col-span-2">
          <StatCard
            title="New Users"
            value={dashboardStats.newUsers.value}
            change={dashboardStats.newUsers.change}
            trend={dashboardStats.newUsers.trend}
            icon={Users}
            iconColor="text-primary"
            iconBg="bg-primary-50"
            sparkline={sparklineUsers}
            size="large"
            delay={0.1}
          />
        </div>
        <div className="col-span-1 lg:col-span-1">
          <StatCard
            title="Conversion"
            value={dashboardStats.conversionRate.value}
            change={dashboardStats.conversionRate.change}
            trend={dashboardStats.conversionRate.trend}
            suffix="%"
            icon={TrendingUp}
            iconColor="text-amber-600"
            iconBg="bg-amber-50"
            delay={0.15}
          />
        </div>
        <div className="col-span-1 lg:col-span-1">
          <StatCard
            title="Projects"
            value={dashboardStats.activeProjects.value}
            change={dashboardStats.activeProjects.change}
            trend={dashboardStats.activeProjects.trend}
            icon={FolderKanban}
            iconColor="text-secondary"
            iconBg="bg-purple-50"
            delay={0.2}
          />
        </div>
      </div>

      {/* ─── Charts Row ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Revenue Area Chart — 60% */}
        <ChartCard
          title="Revenue Overview"
          subtitle="Monthly revenue vs expenses"
          className="lg:col-span-3"
          delay={0.25}
          action={
            <div className="flex gap-1">
              {["6M", "1Y", "All"].map((p) => (
                <button
                  key={p}
                  className={`px-2.5 py-1 rounded-[var(--radius-xs)] text-[11px] font-medium transition-colors
                    ${p === "1Y" ? "bg-primary text-white" : "text-[var(--text-tertiary)] hover:bg-[var(--bg-hover)]"}`}
                >
                  {p}
                </button>
              ))}
            </div>
          }
        >
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={revenueData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#5B6CFF" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#5B6CFF" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="expGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.1} />
                  <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "var(--text-tertiary)" }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "var(--text-tertiary)" }} tickFormatter={(v: number) => `$${v / 1000}k`} />
              <RTooltip
                contentStyle={{ background: "var(--bg-card)", border: "1px solid var(--border-color)", borderRadius: 12, fontSize: 12, boxShadow: "0 4px 12px rgba(0,0,0,0.08)" }}
                formatter={(value) => [`$${Number(value).toLocaleString()}`, undefined]}
              />
              <Area type="monotone" dataKey="revenue" stroke="#5B6CFF" strokeWidth={2} fill="url(#revGrad)" animationDuration={1200} />
              <Area type="monotone" dataKey="expenses" stroke="#8B5CF6" strokeWidth={2} fill="url(#expGrad)" strokeDasharray="5 5" animationDuration={1200} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Traffic Pie — 40% */}
        <ChartCard
          title="Traffic Sources"
          subtitle="Where your visitors come from"
          className="lg:col-span-2"
          delay={0.3}
        >
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={trafficSourcesData}
                cx="50%"
                cy="50%"
                innerRadius={65}
                outerRadius={95}
                paddingAngle={4}
                dataKey="value"
                animationDuration={1200}
                stroke="none"
              >
                {trafficSourcesData.map((entry, idx) => (
                  <Cell key={idx} fill={entry.color} />
                ))}
              </Pie>
              <RTooltip
                contentStyle={{ background: "var(--bg-card)", border: "1px solid var(--border-color)", borderRadius: 12, fontSize: 12 }}
                formatter={(value) => [`${value}%`, undefined]}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 justify-center">
            {trafficSourcesData.map((s) => (
              <div key={s.name} className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full" style={{ background: s.color }} />
                <span className="text-[11px] text-[var(--text-secondary)]">{s.name} ({s.value}%)</span>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>

      {/* ─── Mixed Content Row ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Weekly Sales Bar */}
        <ChartCard title="Weekly Sales" subtitle="This week performance" delay={0.35}>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={weeklySalesData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" vertical={false} />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "var(--text-tertiary)" }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "var(--text-tertiary)" }} tickFormatter={(v: number) => `$${v / 1000}k`} />
              <RTooltip
                contentStyle={{ background: "var(--bg-card)", border: "1px solid var(--border-color)", borderRadius: 12, fontSize: 12 }}
                cursor={{ fill: "var(--bg-hover)" }}
              />
              <Bar dataKey="sales" fill="#5B6CFF" radius={[6, 6, 0, 0]} animationDuration={1200} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Activity Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="card-base p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">Recent Activity</h3>
            <button className="text-[12px] text-primary font-medium hover:underline">View all</button>
          </div>
          <div className="max-h-[240px] overflow-y-auto pr-1">
            <ActivityTimeline activities={activities} maxItems={6} />
          </div>
        </motion.div>

        {/* Upcoming Meetings */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="card-base p-5"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">Upcoming Meetings</h3>
            <button className="text-[12px] text-primary font-medium hover:underline">See schedule</button>
          </div>
          <div className="space-y-3">
            {meetings.map((m) => {
              const MIcon = meetingIcons[m.type];
              return (
                <div key={m.id} className="flex items-center gap-3 p-3 rounded-[var(--radius-md)] hover:bg-[var(--bg-hover)] transition-colors cursor-pointer group">
                  <div className="w-1 h-10 rounded-full shrink-0" style={{ background: m.color }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-medium text-[var(--text-primary)] truncate">{m.title}</p>
                    <p className="text-[11px] text-[var(--text-tertiary)]">
                      {m.time} · {m.duration} · {m.attendees} attendees
                    </p>
                  </div>
                  <MIcon size={16} className="text-[var(--text-tertiary)] group-hover:text-[var(--text-secondary)] transition-colors shrink-0" />
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* ─── Bottom Row ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Recent Orders */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="card-base lg:col-span-3 overflow-hidden"
        >
          <div className="flex items-center justify-between p-5 pb-3">
            <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">Recent Orders</h3>
            <button className="text-[12px] text-primary font-medium hover:underline flex items-center gap-1">
              View all <ArrowUpRight size={12} />
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px]">
              <thead>
                <tr className="border-b border-[var(--border-color)]">
                  {["Order", "Customer", "Product", "Amount", "Status"].map((h) => (
                    <th key={h} className="text-left px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order.id} className="border-b border-[var(--border-light)] hover:bg-[var(--bg-hover)] transition-colors">
                    <td className="px-5 py-3 text-[13px] font-mono text-primary font-medium">{order.id}</td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2.5">
                        <Avatar name={order.customer} initials={order.initials} size="xs" />
                        <span className="text-[13px] text-[var(--text-primary)]">{order.customer}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-[13px] text-[var(--text-secondary)]">{order.product}</td>
                    <td className="px-5 py-3 text-[13px] font-semibold text-[var(--text-primary)]">${order.amount.toLocaleString()}</td>
                    <td className="px-5 py-3">
                      <Badge variant={orderStatusColor[order.status]} dot>{order.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Calendar + Quick Stats */}
        <div className="lg:col-span-2 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55 }}
          >
            <CalendarWidget />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="card-base p-5"
          >
            <h3 className="text-[15px] font-semibold text-[var(--text-primary)] mb-3">Quick Stats</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[var(--bg-hover)] rounded-[var(--radius-md)] p-3 text-center">
                <p className="text-[20px] font-bold text-[var(--text-primary)]">{dashboardStats.pendingTasks.value}</p>
                <p className="text-[11px] text-[var(--text-tertiary)]">Pending Tasks</p>
              </div>
              <div className="bg-[var(--bg-hover)] rounded-[var(--radius-md)] p-3 text-center">
                <p className="text-[20px] font-bold text-[var(--text-primary)]">$86.4K</p>
                <p className="text-[11px] text-[var(--text-tertiary)]">Monthly Profit</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
