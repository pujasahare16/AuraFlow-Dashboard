"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Download, Calendar, TrendingUp, Globe, Smartphone, Monitor,
  Tablet, ArrowUpRight, ArrowDownRight,
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip as RTooltip,
  ResponsiveContainer, Legend,
} from "recharts";
import { ChartCard } from "@/components/chart-card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Tabs } from "@/components/ui/tabs";
import {
  revenueData, trafficSourcesData, salesFunnelData,
  countryData, deviceData, userGrowthData,
} from "@/lib/dummy-data";

const kpiCards = [
  { label: "Total Visitors", value: "284.5K", change: "+12.3%", up: true },
  { label: "Bounce Rate", value: "34.2%", change: "-2.1%", up: true },
  { label: "Avg. Session", value: "4m 32s", change: "+8.7%", up: true },
  { label: "Page Views", value: "1.2M", change: "+15.4%", up: true },
];

export default function AnalyticsPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [dateRange, setDateRange] = useState("30d");

  return (
    <div className="px-4 lg:px-6 py-6 max-w-[1600px] mx-auto space-y-6">
      {/* Header */}
      <div>
        <Breadcrumb items={[{ label: "Dashboard", href: "/" }, { label: "Analytics" }]} />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-4">
          <div>
            <h1 className="text-[24px] font-bold text-[var(--text-primary)] tracking-tight">Analytics</h1>
            <p className="text-[14px] text-[var(--text-secondary)] mt-0.5">
              Track performance and gain actionable insights
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center bg-[var(--bg-hover)] rounded-[var(--radius-md)] p-0.5">
              {["7d", "30d", "90d", "1y"].map((r) => (
                <button
                  key={r}
                  onClick={() => setDateRange(r)}
                  className={`px-3 py-1.5 rounded-[var(--radius-sm)] text-[12px] font-medium transition-all ${
                    dateRange === r
                      ? "bg-[var(--bg-card)] text-[var(--text-primary)] shadow-xs"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
            <Button variant="outline" size="sm" icon={<Download size={14} />}>
              Export
            </Button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((kpi, i) => (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.08 }}
            className="card-base p-5"
          >
            <p className="text-[12px] font-medium text-[var(--text-secondary)] mb-1">{kpi.label}</p>
            <p className="text-[22px] font-bold text-[var(--text-primary)] tracking-tight">{kpi.value}</p>
            <span className={`inline-flex items-center gap-0.5 text-[12px] font-semibold mt-1.5 ${kpi.up ? "text-green-600" : "text-red-600"}`}>
              {kpi.up ? <ArrowUpRight size={13} /> : <ArrowDownRight size={13} />}
              {kpi.change}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Revenue Trend (large) */}
      <ChartCard
        title="Revenue Trend"
        subtitle="Monthly revenue, expenses, and profit"
        delay={0.2}
        action={
          <div className="flex items-center gap-4 text-[11px]">
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-0.5 rounded bg-primary inline-block" /> Revenue</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-0.5 rounded bg-secondary inline-block" /> Expenses</span>
            <span className="flex items-center gap-1.5"><span className="w-2.5 h-0.5 rounded bg-accent inline-block" /> Profit</span>
          </div>
        }
      >
        <ResponsiveContainer width="100%" height={320}>
          <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: -15, bottom: 0 }}>
            <defs>
              <linearGradient id="aRevGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#5B6CFF" stopOpacity={0.12} />
                <stop offset="95%" stopColor="#5B6CFF" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" vertical={false} />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "var(--text-tertiary)" }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "var(--text-tertiary)" }} tickFormatter={(v: number) => `$${v / 1000}k`} />
            <RTooltip contentStyle={{ background: "var(--bg-card)", border: "1px solid var(--border-color)", borderRadius: 12, fontSize: 12 }} />
            <Area type="monotone" dataKey="revenue" stroke="#5B6CFF" strokeWidth={2} fill="url(#aRevGrad)" animationDuration={1200} />
            <Area type="monotone" dataKey="expenses" stroke="#8B5CF6" strokeWidth={1.5} fill="none" strokeDasharray="5 5" animationDuration={1200} />
            <Line type="monotone" dataKey="profit" stroke="#00C2A8" strokeWidth={2} dot={false} animationDuration={1200} />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Row: Traffic Sources + Sales Funnel */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Traffic Sources Horizontal Bar */}
        <ChartCard title="Traffic Sources" subtitle="Visitor acquisition channels" delay={0.3}>
          <div className="space-y-4 mt-2">
            {trafficSourcesData.map((source, i) => (
              <motion.div
                key={source.name}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.08 }}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[13px] font-medium text-[var(--text-primary)]">{source.name}</span>
                  <span className="text-[13px] font-semibold text-[var(--text-primary)]">{source.value}%</span>
                </div>
                <div className="h-2.5 bg-[var(--bg-hover)] rounded-full overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: source.color }}
                    initial={{ width: 0 }}
                    animate={{ width: `${source.value}%` }}
                    transition={{ duration: 0.8, delay: 0.5 + i * 0.1 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </ChartCard>

        {/* Sales Funnel */}
        <ChartCard title="Sales Funnel" subtitle="Conversion through stages" delay={0.35}>
          <div className="space-y-3 mt-2">
            {salesFunnelData.map((stage, i) => {
              const maxVal = salesFunnelData[0].value;
              const pct = (stage.value / maxVal) * 100;
              const convRate = i > 0 ? ((stage.value / salesFunnelData[i - 1].value) * 100).toFixed(0) : "100";
              return (
                <motion.div
                  key={stage.stage}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[13px] font-medium text-[var(--text-primary)]">{stage.stage}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-[12px] text-[var(--text-tertiary)]">{convRate}%</span>
                      <span className="text-[13px] font-semibold text-[var(--text-primary)]">{stage.value.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="h-7 bg-[var(--bg-hover)] rounded-[var(--radius-sm)] overflow-hidden flex items-center">
                    <motion.div
                      className="h-full rounded-[var(--radius-sm)] flex items-center justify-end pr-2"
                      style={{ background: stage.fill }}
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.8, delay: 0.5 + i * 0.12 }}
                    >
                      {pct > 20 && (
                        <span className="text-[10px] font-semibold text-white">{stage.value.toLocaleString()}</span>
                      )}
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </ChartCard>
      </div>

      {/* Row: Countries + Devices + User Growth */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Country Breakdown */}
        <ChartCard title="Top Countries" subtitle="Users by country" delay={0.4}>
          <div className="space-y-3 mt-1">
            {countryData.slice(0, 6).map((c, i) => (
              <motion.div
                key={c.country}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 + i * 0.06 }}
                className="flex items-center gap-3"
              >
                <span className="text-[13px] text-[var(--text-primary)] w-28 truncate">{c.country}</span>
                <div className="flex-1 h-1.5 bg-[var(--bg-hover)] rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-primary rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${c.percentage}%` }}
                    transition={{ duration: 0.6, delay: 0.6 + i * 0.08 }}
                  />
                </div>
                <span className="text-[12px] font-medium text-[var(--text-secondary)] w-10 text-right">{c.percentage}%</span>
              </motion.div>
            ))}
          </div>
        </ChartCard>

        {/* Device Breakdown */}
        <ChartCard title="Devices" subtitle="Sessions by device type" delay={0.45}>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={deviceData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={75}
                paddingAngle={5}
                dataKey="value"
                animationDuration={1200}
                stroke="none"
              >
                {deviceData.map((entry, idx) => (
                  <Cell key={idx} fill={entry.color} />
                ))}
              </Pie>
              <RTooltip contentStyle={{ background: "var(--bg-card)", border: "1px solid var(--border-color)", borderRadius: 12, fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {deviceData.map((d) => {
              const DevIcon = d.name === "Desktop" ? Monitor : d.name === "Mobile" ? Smartphone : Tablet;
              return (
                <div key={d.name} className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-sm" style={{ background: d.color }} />
                  <DevIcon size={14} className="text-[var(--text-tertiary)]" />
                  <span className="text-[12px] text-[var(--text-secondary)] flex-1">{d.name}</span>
                  <span className="text-[12px] font-semibold text-[var(--text-primary)]">{d.value}%</span>
                </div>
              );
            })}
          </div>
        </ChartCard>

        {/* User Growth */}
        <ChartCard title="User Growth" subtitle="Current vs previous year" delay={0.5}>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={userGrowthData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-light)" vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "var(--text-tertiary)" }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "var(--text-tertiary)" }} />
              <RTooltip contentStyle={{ background: "var(--bg-card)", border: "1px solid var(--border-color)", borderRadius: 12, fontSize: 12 }} />
              <Line type="monotone" dataKey="current" stroke="#5B6CFF" strokeWidth={2} dot={false} animationDuration={1200} />
              <Line type="monotone" dataKey="previous" stroke="#94A3B8" strokeWidth={1.5} dot={false} strokeDasharray="4 4" animationDuration={1200} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Heatmap */}
      <ChartCard title="Activity Heatmap" subtitle="User activity by day and hour" delay={0.55}>
        <div className="overflow-x-auto">
          <div className="min-w-[600px]">
            {/* Hour labels */}
            <div className="flex mb-1 pl-10">
              {Array.from({ length: 24 }, (_, h) => (
                <div key={h} className="flex-1 text-center text-[9px] text-[var(--text-tertiary)]">
                  {h % 4 === 0 ? `${h}:00` : ""}
                </div>
              ))}
            </div>
            {/* Rows */}
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => (
              <div key={day} className="flex items-center gap-1 mb-1">
                <span className="w-8 text-[10px] text-[var(--text-tertiary)] text-right pr-1">{day}</span>
                <div className="flex-1 flex gap-[2px]">
                  {Array.from({ length: 24 }, (_, h) => {
                    const val = Math.floor(Math.random() * 100);
                    const opacity = val / 100;
                    return (
                      <div
                        key={h}
                        className="flex-1 h-5 rounded-[2px] transition-colors"
                        style={{ background: `rgba(91, 108, 255, ${0.08 + opacity * 0.6})` }}
                        title={`${day} ${h}:00 — ${val} events`}
                      />
                    );
                  })}
                </div>
              </div>
            ))}
            <div className="flex items-center justify-end gap-1 mt-2">
              <span className="text-[9px] text-[var(--text-tertiary)]">Less</span>
              {[0.1, 0.25, 0.4, 0.55, 0.7].map((o, i) => (
                <div key={i} className="w-3.5 h-3.5 rounded-[2px]" style={{ background: `rgba(91, 108, 255, ${o})` }} />
              ))}
              <span className="text-[9px] text-[var(--text-tertiary)]">More</span>
            </div>
          </div>
        </div>
      </ChartCard>
    </div>
  );
}
