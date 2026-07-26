// ═══════════════════════════════════════════════════════════
// AuraFlow — Realistic Dummy Data
// ═══════════════════════════════════════════════════════════

export const currentUser = {
  name: "Alex Rivera",
  email: "alex.rivera@auraflow.io",
  avatar: "",
  role: "Admin",
  initials: "AR",
};

// ── Revenue Chart Data ──
export const revenueData = [
  { month: "Jan", revenue: 18500, expenses: 12200, profit: 6300 },
  { month: "Feb", revenue: 22800, expenses: 13100, profit: 9700 },
  { month: "Mar", revenue: 19200, expenses: 11800, profit: 7400 },
  { month: "Apr", revenue: 27600, expenses: 14500, profit: 13100 },
  { month: "May", revenue: 31200, expenses: 15800, profit: 15400 },
  { month: "Jun", revenue: 28900, expenses: 14200, profit: 14700 },
  { month: "Jul", revenue: 35400, expenses: 16700, profit: 18700 },
  { month: "Aug", revenue: 32100, expenses: 15400, profit: 16700 },
  { month: "Sep", revenue: 38700, expenses: 17200, profit: 21500 },
  { month: "Oct", revenue: 41200, expenses: 18100, profit: 23100 },
  { month: "Nov", revenue: 39800, expenses: 17600, profit: 22200 },
  { month: "Dec", revenue: 45600, expenses: 19400, profit: 26200 },
];

// ── Weekly Sales ──
export const weeklySalesData = [
  { day: "Mon", sales: 4200, orders: 42 },
  { day: "Tue", sales: 5800, orders: 58 },
  { day: "Wed", sales: 3900, orders: 39 },
  { day: "Thu", sales: 6700, orders: 67 },
  { day: "Fri", sales: 8100, orders: 81 },
  { day: "Sat", sales: 5200, orders: 52 },
  { day: "Sun", sales: 3100, orders: 31 },
];

// ── Traffic Sources ──
export const trafficSourcesData = [
  { name: "Direct", value: 35, color: "#5B6CFF" },
  { name: "Organic", value: 28, color: "#8B5CF6" },
  { name: "Referral", value: 18, color: "#00C2A8" },
  { name: "Social", value: 12, color: "#F59E0B" },
  { name: "Email", value: 7, color: "#EF4444" },
];

// ── Sales Funnel ──
export const salesFunnelData = [
  { stage: "Visitors", value: 12840, fill: "#5B6CFF" },
  { stage: "Leads", value: 6420, fill: "#7B8AFF" },
  { stage: "Qualified", value: 3210, fill: "#8B5CF6" },
  { stage: "Proposals", value: 1605, fill: "#A78BFA" },
  { stage: "Closed", value: 802, fill: "#00C2A8" },
];

// ── Countries ──
export const countryData = [
  { country: "United States", users: 8420, percentage: 34 },
  { country: "United Kingdom", users: 4210, percentage: 17 },
  { country: "Germany", users: 3150, percentage: 13 },
  { country: "Canada", users: 2470, percentage: 10 },
  { country: "Australia", users: 1980, percentage: 8 },
  { country: "France", users: 1730, percentage: 7 },
  { country: "India", users: 1480, percentage: 6 },
  { country: "Japan", users: 1240, percentage: 5 },
];

// ── Device Data ──
export const deviceData = [
  { name: "Desktop", value: 58, color: "#5B6CFF" },
  { name: "Mobile", value: 32, color: "#8B5CF6" },
  { name: "Tablet", value: 10, color: "#00C2A8" },
];

// ── User Growth ──
export const userGrowthData = [
  { month: "Jan", current: 1200, previous: 980 },
  { month: "Feb", current: 1450, previous: 1100 },
  { month: "Mar", current: 1320, previous: 1050 },
  { month: "Apr", current: 1680, previous: 1250 },
  { month: "May", current: 1920, previous: 1380 },
  { month: "Jun", current: 2100, previous: 1520 },
  { month: "Jul", current: 2380, previous: 1640 },
  { month: "Aug", current: 2560, previous: 1780 },
  { month: "Sep", current: 2840, previous: 1920 },
  { month: "Oct", current: 3100, previous: 2100 },
  { month: "Nov", current: 3380, previous: 2280 },
  { month: "Dec", current: 3650, previous: 2460 },
];

// ── Stat Cards ──
export const dashboardStats = {
  revenue: { value: 284600, change: 12.5, trend: "up" as const },
  newUsers: { value: 2847, change: 8.3, trend: "up" as const },
  conversionRate: { value: 4.28, change: -0.6, trend: "down" as const },
  activeProjects: { value: 24, change: 4, trend: "up" as const },
  pendingTasks: { value: 18, change: -3, trend: "down" as const },
  monthlyProfit: { value: 86400, change: 15.2, trend: "up" as const },
};

// ── Users ──
export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  initials: string;
  role: "Admin" | "Editor" | "Viewer" | "Manager";
  status: "Active" | "Inactive" | "Pending";
  joined: string;
  lastActive: string;
  department: string;
}

export const users: User[] = [
  { id: "1", name: "Sarah Chen", email: "sarah.chen@auraflow.io", avatar: "", initials: "SC", role: "Admin", status: "Active", joined: "2024-01-15", lastActive: "2 min ago", department: "Engineering" },
  { id: "2", name: "Marcus Johnson", email: "marcus.j@auraflow.io", avatar: "", initials: "MJ", role: "Manager", status: "Active", joined: "2024-02-20", lastActive: "5 min ago", department: "Marketing" },
  { id: "3", name: "Emily Nakamura", email: "emily.n@auraflow.io", avatar: "", initials: "EN", role: "Editor", status: "Active", joined: "2024-03-10", lastActive: "1 hr ago", department: "Design" },
  { id: "4", name: "David Okafor", email: "david.o@auraflow.io", avatar: "", initials: "DO", role: "Viewer", status: "Inactive", joined: "2024-03-22", lastActive: "3 days ago", department: "Sales" },
  { id: "5", name: "Lisa Patel", email: "lisa.p@auraflow.io", avatar: "", initials: "LP", role: "Editor", status: "Active", joined: "2024-04-05", lastActive: "30 min ago", department: "Engineering" },
  { id: "6", name: "James Wilson", email: "james.w@auraflow.io", avatar: "", initials: "JW", role: "Manager", status: "Active", joined: "2024-04-18", lastActive: "15 min ago", department: "Product" },
  { id: "7", name: "Ana Rodriguez", email: "ana.r@auraflow.io", avatar: "", initials: "AR", role: "Viewer", status: "Pending", joined: "2024-05-02", lastActive: "Never", department: "Marketing" },
  { id: "8", name: "Tom Eriksson", email: "tom.e@auraflow.io", avatar: "", initials: "TE", role: "Editor", status: "Active", joined: "2024-05-14", lastActive: "2 hr ago", department: "Design" },
  { id: "9", name: "Priya Sharma", email: "priya.s@auraflow.io", avatar: "", initials: "PS", role: "Admin", status: "Active", joined: "2024-06-01", lastActive: "Just now", department: "Engineering" },
  { id: "10", name: "Oliver Bennett", email: "oliver.b@auraflow.io", avatar: "", initials: "OB", role: "Viewer", status: "Inactive", joined: "2024-06-15", lastActive: "1 week ago", department: "Support" },
  { id: "11", name: "Mia Zhang", email: "mia.z@auraflow.io", avatar: "", initials: "MZ", role: "Manager", status: "Active", joined: "2024-07-01", lastActive: "10 min ago", department: "Product" },
  { id: "12", name: "Ryan Cooper", email: "ryan.c@auraflow.io", avatar: "", initials: "RC", role: "Editor", status: "Pending", joined: "2024-07-20", lastActive: "Never", department: "Engineering" },
];

// ── Activity Timeline ──
export interface Activity {
  id: string;
  user: string;
  initials: string;
  action: string;
  target: string;
  time: string;
  type: "create" | "update" | "delete" | "comment" | "deploy" | "review";
}

export const activities: Activity[] = [
  { id: "1", user: "Sarah Chen", initials: "SC", action: "deployed", target: "v2.4.0 to production", time: "2 min ago", type: "deploy" },
  { id: "2", user: "Marcus Johnson", initials: "MJ", action: "created", target: "Q3 Marketing Campaign", time: "15 min ago", type: "create" },
  { id: "3", user: "Emily Nakamura", initials: "EN", action: "updated", target: "Brand Guidelines v3", time: "1 hr ago", type: "update" },
  { id: "4", user: "David Okafor", initials: "DO", action: "commented on", target: "Sales Pipeline Review", time: "2 hr ago", type: "comment" },
  { id: "5", user: "Lisa Patel", initials: "LP", action: "reviewed", target: "Pull Request #482", time: "3 hr ago", type: "review" },
  { id: "6", user: "James Wilson", initials: "JW", action: "created", target: "Sprint 24 Planning", time: "5 hr ago", type: "create" },
  { id: "7", user: "Priya Sharma", initials: "PS", action: "deleted", target: "Deprecated API endpoint", time: "6 hr ago", type: "delete" },
  { id: "8", user: "Tom Eriksson", initials: "TE", action: "updated", target: "Design System Components", time: "8 hr ago", type: "update" },
];

// ── Meetings ──
export interface Meeting {
  id: string;
  title: string;
  time: string;
  duration: string;
  attendees: number;
  type: "video" | "in-person" | "phone";
  color: string;
}

export const meetings: Meeting[] = [
  { id: "1", title: "Product Sync", time: "09:00 AM", duration: "30 min", attendees: 6, type: "video", color: "#5B6CFF" },
  { id: "2", title: "Design Review", time: "11:00 AM", duration: "1 hr", attendees: 4, type: "video", color: "#8B5CF6" },
  { id: "3", title: "Client Call — Acme Corp", time: "02:00 PM", duration: "45 min", attendees: 3, type: "phone", color: "#00C2A8" },
  { id: "4", title: "Sprint Retrospective", time: "04:00 PM", duration: "1 hr", attendees: 8, type: "in-person", color: "#F59E0B" },
];

// ── Recent Orders ──
export interface Order {
  id: string;
  customer: string;
  initials: string;
  product: string;
  amount: number;
  status: "Completed" | "Processing" | "Shipped" | "Cancelled";
  date: string;
}

export const recentOrders: Order[] = [
  { id: "ORD-7291", customer: "Acme Corp", initials: "AC", product: "Enterprise Plan", amount: 2400, status: "Completed", date: "Jul 24, 2026" },
  { id: "ORD-7290", customer: "TechFlow Inc", initials: "TF", product: "Pro License × 5", amount: 1750, status: "Processing", date: "Jul 24, 2026" },
  { id: "ORD-7289", customer: "DesignHub", initials: "DH", product: "Team Plan", amount: 890, status: "Shipped", date: "Jul 23, 2026" },
  { id: "ORD-7288", customer: "CloudBase", initials: "CB", product: "API Add-on", amount: 340, status: "Completed", date: "Jul 23, 2026" },
  { id: "ORD-7287", customer: "StartupXYZ", initials: "SX", product: "Starter Plan", amount: 120, status: "Cancelled", date: "Jul 22, 2026" },
  { id: "ORD-7286", customer: "DataPrime", initials: "DP", product: "Enterprise Plan", amount: 2400, status: "Completed", date: "Jul 22, 2026" },
];

// ── Notifications ──
export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: "info" | "success" | "warning" | "error";
}

export const notifications: Notification[] = [
  { id: "1", title: "New team member", message: "Ana Rodriguez has joined the team", time: "2 min ago", read: false, type: "info" },
  { id: "2", title: "Deployment success", message: "v2.4.0 deployed to production", time: "15 min ago", read: false, type: "success" },
  { id: "3", title: "Storage warning", message: "You've used 85% of your storage", time: "1 hr ago", read: false, type: "warning" },
  { id: "4", title: "Payment received", message: "$2,400 from Acme Corp", time: "3 hr ago", read: true, type: "success" },
  { id: "5", title: "Build failed", message: "Pipeline #1284 failed on staging", time: "5 hr ago", read: true, type: "error" },
];

// ── Command Palette Items ──
export interface CommandItem {
  id: string;
  label: string;
  category: string;
  shortcut?: string;
  icon: string;
}

export const commandItems: CommandItem[] = [
  { id: "1", label: "Go to Dashboard", category: "Navigation", icon: "LayoutDashboard" },
  { id: "2", label: "Go to Analytics", category: "Navigation", icon: "BarChart3" },
  { id: "3", label: "Go to Users", category: "Navigation", icon: "Users" },
  { id: "4", label: "Go to Settings", category: "Navigation", icon: "Settings" },
  { id: "5", label: "Create New Project", category: "Actions", icon: "FolderPlus" },
  { id: "6", label: "Create Invoice", category: "Actions", icon: "FileText" },
  { id: "7", label: "Invite Team Member", category: "Actions", icon: "UserPlus" },
  { id: "8", label: "Export Report", category: "Actions", icon: "Download" },
  { id: "9", label: "Toggle Dark Mode", category: "Preferences", shortcut: "⌘D", icon: "Moon" },
  { id: "10", label: "Toggle Sidebar", category: "Preferences", shortcut: "⌘B", icon: "PanelLeft" },
];

// ── Heatmap Data ──
export const heatmapData = Array.from({ length: 7 }, (_, dayIdx) =>
  Array.from({ length: 24 }, (_, hourIdx) => ({
    day: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][dayIdx],
    hour: hourIdx,
    value: Math.floor(Math.random() * 100),
  }))
).flat();

// ── Integrations ──
export interface Integration {
  id: string;
  name: string;
  description: string;
  connected: boolean;
  icon: string;
  category: string;
}

export const integrations: Integration[] = [
  { id: "1", name: "Slack", description: "Get notifications in your Slack channels", connected: true, icon: "MessageSquare", category: "Communication" },
  { id: "2", name: "GitHub", description: "Connect your repositories", connected: true, icon: "Github", category: "Development" },
  { id: "3", name: "Figma", description: "Sync design files and assets", connected: false, icon: "Figma", category: "Design" },
  { id: "4", name: "Google Drive", description: "Import and export documents", connected: true, icon: "HardDrive", category: "Storage" },
  { id: "5", name: "Stripe", description: "Process payments and invoices", connected: true, icon: "CreditCard", category: "Payments" },
  { id: "6", name: "Notion", description: "Sync notes and documentation", connected: false, icon: "BookOpen", category: "Productivity" },
  { id: "7", name: "Linear", description: "Issue tracking and project management", connected: false, icon: "GitBranch", category: "Development" },
  { id: "8", name: "Intercom", description: "Customer messaging and support", connected: true, icon: "Headphones", category: "Support" },
];

// ── Calendar Events ──
export const calendarEvents: Record<number, { title: string; color: string }[]> = {
  3: [{ title: "Team Standup", color: "#5B6CFF" }],
  7: [{ title: "Sprint Review", color: "#8B5CF6" }],
  12: [{ title: "Design Sync", color: "#00C2A8" }, { title: "Client Call", color: "#F59E0B" }],
  15: [{ title: "Board Meeting", color: "#EF4444" }],
  18: [{ title: "Launch Party", color: "#22C55E" }],
  22: [{ title: "Retrospective", color: "#5B6CFF" }],
  26: [{ title: "Quarterly Review", color: "#8B5CF6" }],
};
