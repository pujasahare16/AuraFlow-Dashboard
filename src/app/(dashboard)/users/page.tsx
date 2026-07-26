"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, Filter, Download, Upload, UserPlus, MoreHorizontal,
  ChevronDown, Trash2, Edit, Eye, Mail, Check, X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Modal } from "@/components/ui/modal";
import { Pagination } from "@/components/ui/pagination";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Dropdown } from "@/components/ui/dropdown";
import { users, type User } from "@/lib/dummy-data";

const ITEMS_PER_PAGE = 8;

const roleBadgeVariant: Record<string, "primary" | "secondary" | "info" | "warning"> = {
  Admin: "primary",
  Manager: "secondary",
  Editor: "info",
  Viewer: "warning",
};

const statusBadgeVariant: Record<string, "success" | "danger" | "warning"> = {
  Active: "success",
  Inactive: "danger",
  Pending: "warning",
};

export default function UsersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("All");
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedUsers, setSelectedUsers] = useState<Set<string>>(new Set());
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [showProfileDrawer, setShowProfileDrawer] = useState<User | null>(null);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState("Editor");

  const filtered = useMemo(() => {
    return users.filter((u) => {
      const matchSearch =
        u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.email.toLowerCase().includes(searchQuery.toLowerCase());
      const matchRole = roleFilter === "All" || u.role === roleFilter;
      const matchStatus = statusFilter === "All" || u.status === statusFilter;
      return matchSearch && matchRole && matchStatus;
    });
  }, [searchQuery, roleFilter, statusFilter]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const toggleSelect = (id: string) => {
    setSelectedUsers((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (selectedUsers.size === paginated.length) {
      setSelectedUsers(new Set());
    } else {
      setSelectedUsers(new Set(paginated.map((u) => u.id)));
    }
  };

  return (
    <div className="px-4 lg:px-6 py-6 max-w-[1600px] mx-auto space-y-6">
      {/* Header */}
      <div>
        <Breadcrumb items={[{ label: "Dashboard", href: "/" }, { label: "Users" }]} />
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-4">
          <div>
            <h1 className="text-[24px] font-bold text-[var(--text-primary)] tracking-tight">
              User Management
            </h1>
            <p className="text-[14px] text-[var(--text-secondary)] mt-0.5">
              Manage your team members and their permissions
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" icon={<Upload size={14} />}>
              Import
            </Button>
            <Button variant="outline" size="sm" icon={<Download size={14} />}>
              Export CSV
            </Button>
            <Button size="sm" icon={<UserPlus size={14} />} onClick={() => setShowInviteModal(true)}>
              Invite User
            </Button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="card-base p-4 flex flex-col sm:flex-row items-start sm:items-center gap-3"
      >
        <div className="flex-1 w-full sm:w-auto">
          <Input
            placeholder="Search users..."
            icon={<Search size={15} />}
            value={searchQuery}
            onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
          />
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <select
              value={roleFilter}
              onChange={(e) => { setRoleFilter(e.target.value); setCurrentPage(1); }}
              className="appearance-none bg-[var(--bg-input)] border border-[var(--border-color)] rounded-[var(--radius-md)] px-3 py-2.5 pr-8 text-[13px] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            >
              <option value="All">All Roles</option>
              <option value="Admin">Admin</option>
              <option value="Manager">Manager</option>
              <option value="Editor">Editor</option>
              <option value="Viewer">Viewer</option>
            </select>
            <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] pointer-events-none" />
          </div>
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
              className="appearance-none bg-[var(--bg-input)] border border-[var(--border-color)] rounded-[var(--radius-md)] px-3 py-2.5 pr-8 text-[13px] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="Pending">Pending</option>
            </select>
            <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] pointer-events-none" />
          </div>
        </div>
      </motion.div>

      {/* Bulk Actions Bar */}
      <AnimatePresence>
        {selectedUsers.size > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="flex items-center gap-3 bg-primary-50 border border-primary/20 rounded-[var(--radius-md)] px-4 py-2.5"
          >
            <span className="text-[13px] font-medium text-primary">
              {selectedUsers.size} selected
            </span>
            <div className="flex-1" />
            <Button variant="ghost" size="sm" icon={<Mail size={13} />}>
              Email
            </Button>
            <Button variant="ghost" size="sm" icon={<Edit size={13} />}>
              Change Role
            </Button>
            <Button variant="danger" size="sm" icon={<Trash2 size={13} />}>
              Delete
            </Button>
            <button
              onClick={() => setSelectedUsers(new Set())}
              className="p-1 rounded text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors"
              aria-label="Clear selection"
            >
              <X size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Data Table */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="card-base overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="border-b border-[var(--border-color)] bg-[var(--bg-hover)]/50">
                <th className="w-12 px-4 py-3">
                  <input
                    type="checkbox"
                    checked={selectedUsers.size === paginated.length && paginated.length > 0}
                    onChange={toggleSelectAll}
                    className="w-4 h-4 rounded border-[var(--border-color)] accent-[#5B6CFF]"
                    aria-label="Select all users"
                  />
                </th>
                {["Name", "Role", "Status", "Department", "Joined", "Last Active", ""].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {paginated.map((user, idx) => (
                <motion.tr
                  key={user.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: idx * 0.03 }}
                  className={`border-b border-[var(--border-light)] hover:bg-[var(--bg-hover)] transition-colors ${
                    selectedUsers.has(user.id) ? "bg-primary-50/30" : ""
                  }`}
                >
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selectedUsers.has(user.id)}
                      onChange={() => toggleSelect(user.id)}
                      className="w-4 h-4 rounded border-[var(--border-color)] accent-[#5B6CFF]"
                      aria-label={`Select ${user.name}`}
                    />
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => setShowProfileDrawer(user)}
                      className="flex items-center gap-3 group text-left"
                    >
                      <Avatar name={user.name} initials={user.initials} size="sm" status={user.status === "Active" ? "online" : user.status === "Inactive" ? "offline" : "away"} />
                      <div>
                        <p className="text-[13px] font-medium text-[var(--text-primary)] group-hover:text-primary transition-colors">{user.name}</p>
                        <p className="text-[11px] text-[var(--text-tertiary)]">{user.email}</p>
                      </div>
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={roleBadgeVariant[user.role]}>{user.role}</Badge>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant={statusBadgeVariant[user.status]} dot>{user.status}</Badge>
                  </td>
                  <td className="px-4 py-3 text-[13px] text-[var(--text-secondary)]">{user.department}</td>
                  <td className="px-4 py-3 text-[13px] text-[var(--text-secondary)]">
                    {new Date(user.joined).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </td>
                  <td className="px-4 py-3 text-[12px] text-[var(--text-tertiary)]">{user.lastActive}</td>
                  <td className="px-4 py-3">
                    <Dropdown
                      trigger={
                        <button className="p-1.5 rounded-[var(--radius-xs)] text-[var(--text-tertiary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-secondary)] transition-colors" aria-label="Actions">
                          <MoreHorizontal size={16} />
                        </button>
                      }
                      items={[
                        { id: "view", label: "View Profile", icon: <Eye size={14} />, onClick: () => setShowProfileDrawer(user) },
                        { id: "edit", label: "Edit User", icon: <Edit size={14} /> },
                        { id: "email", label: "Send Email", icon: <Mail size={14} /> },
                        { id: "d1", label: "", divider: true },
                        { id: "delete", label: "Delete User", icon: <Trash2 size={14} />, danger: true },
                      ]}
                    />
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="flex items-center justify-between px-5 py-3 border-t border-[var(--border-color)]">
          <p className="text-[12px] text-[var(--text-tertiary)]">
            Showing {(currentPage - 1) * ITEMS_PER_PAGE + 1}–{Math.min(currentPage * ITEMS_PER_PAGE, filtered.length)} of {filtered.length} users
          </p>
          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
        </div>
      </motion.div>

      {/* Invite User Modal */}
      <Modal
        isOpen={showInviteModal}
        onClose={() => setShowInviteModal(false)}
        title="Invite Team Member"
        description="Send an invitation to join your workspace"
      >
        <div className="space-y-4">
          <Input
            label="Email Address"
            type="email"
            placeholder="colleague@company.com"
            icon={<Mail size={15} />}
            value={inviteEmail}
            onChange={(e) => setInviteEmail(e.target.value)}
          />
          <div className="flex flex-col gap-1.5">
            <label className="text-[13px] font-medium text-[var(--text-primary)]">Role</label>
            <div className="relative">
              <select
                value={inviteRole}
                onChange={(e) => setInviteRole(e.target.value)}
                className="w-full appearance-none bg-[var(--bg-input)] border border-[var(--border-color)] rounded-[var(--radius-md)] px-3.5 py-2.5 pr-8 text-[14px] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              >
                <option value="Admin">Admin</option>
                <option value="Manager">Manager</option>
                <option value="Editor">Editor</option>
                <option value="Viewer">Viewer</option>
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] pointer-events-none" />
            </div>
          </div>
          <div className="flex gap-3 justify-end pt-2">
            <Button variant="outline" onClick={() => setShowInviteModal(false)}>Cancel</Button>
            <Button icon={<UserPlus size={14} />} onClick={() => setShowInviteModal(false)}>
              Send Invitation
            </Button>
          </div>
        </div>
      </Modal>

      {/* Profile Drawer */}
      <AnimatePresence>
        {showProfileDrawer && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-[var(--overlay)] z-40"
              onClick={() => setShowProfileDrawer(null)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-[var(--bg-card)] border-l border-[var(--border-color)] shadow-elevated z-50 overflow-y-auto"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-[17px] font-semibold text-[var(--text-primary)]">User Profile</h2>
                  <button
                    onClick={() => setShowProfileDrawer(null)}
                    className="p-1.5 rounded-[var(--radius-sm)] text-[var(--text-tertiary)] hover:bg-[var(--bg-hover)] transition-colors"
                    aria-label="Close profile"
                  >
                    <X size={16} />
                  </button>
                </div>

                <div className="flex flex-col items-center text-center mb-6">
                  <Avatar name={showProfileDrawer.name} initials={showProfileDrawer.initials} size="xl" status={showProfileDrawer.status === "Active" ? "online" : "offline"} />
                  <h3 className="text-[18px] font-bold text-[var(--text-primary)] mt-4">{showProfileDrawer.name}</h3>
                  <p className="text-[13px] text-[var(--text-secondary)]">{showProfileDrawer.email}</p>
                  <div className="flex gap-2 mt-3">
                    <Badge variant={roleBadgeVariant[showProfileDrawer.role]}>{showProfileDrawer.role}</Badge>
                    <Badge variant={statusBadgeVariant[showProfileDrawer.status]} dot>{showProfileDrawer.status}</Badge>
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    { label: "Department", value: showProfileDrawer.department },
                    { label: "Joined", value: new Date(showProfileDrawer.joined).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) },
                    { label: "Last Active", value: showProfileDrawer.lastActive },
                    { label: "User ID", value: showProfileDrawer.id },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between py-2.5 border-b border-[var(--border-light)]">
                      <span className="text-[13px] text-[var(--text-secondary)]">{item.label}</span>
                      <span className="text-[13px] font-medium text-[var(--text-primary)]">{item.value}</span>
                    </div>
                  ))}
                </div>

                <div className="flex gap-2 mt-6">
                  <Button variant="outline" fullWidth icon={<Mail size={14} />}>Send Email</Button>
                  <Button fullWidth icon={<Edit size={14} />}>Edit User</Button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
