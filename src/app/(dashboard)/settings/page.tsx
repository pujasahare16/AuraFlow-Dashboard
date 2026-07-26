"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  User, Shield, CreditCard, Bell, Palette, Link2, Key,
  AlertTriangle, Camera, Copy, Trash2, Check, Globe,
  Mail, Smartphone, MessageSquare, Eye, EyeOff,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Modal } from "@/components/ui/modal";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { useTheme } from "@/context/theme-context";
import { currentUser, integrations } from "@/lib/dummy-data";

type SettingsSection = "profile" | "security" | "billing" | "notifications" | "appearance" | "integrations" | "api" | "danger";

const sections: { id: SettingsSection; label: string; icon: typeof User }[] = [
  { id: "profile", label: "Profile", icon: User },
  { id: "security", label: "Security", icon: Shield },
  { id: "billing", label: "Billing", icon: CreditCard },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "integrations", label: "Integrations", icon: Link2 },
  { id: "api", label: "API Keys", icon: Key },
  { id: "danger", label: "Danger Zone", icon: AlertTriangle },
];

const notifCategories = [
  { label: "New team member joins", email: true, push: true, sms: false },
  { label: "Project updates", email: true, push: true, sms: false },
  { label: "Task assignments", email: true, push: true, sms: true },
  { label: "Invoice payments", email: true, push: false, sms: true },
  { label: "Weekly digest", email: true, push: false, sms: false },
  { label: "Security alerts", email: true, push: true, sms: true },
];

const apiKeys = [
  { name: "Production API Key", key: "nf_live_sk_••••••••4a2f", created: "Jan 15, 2025", lastUsed: "2 hours ago" },
  { name: "Staging API Key", key: "nf_test_sk_••••••••9b1c", created: "Mar 20, 2025", lastUsed: "3 days ago" },
  { name: "Webhook Secret", key: "whsec_••••••••7d3e", created: "Jun 1, 2025", lastUsed: "1 hour ago" },
];

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState<SettingsSection>("profile");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [twoFA, setTwoFA] = useState(false);
  const { theme, setTheme } = useTheme();

  const renderContent = () => {
    switch (activeSection) {
      case "profile":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-[18px] font-semibold text-[var(--text-primary)]">Profile</h2>
              <p className="text-[13px] text-[var(--text-secondary)] mt-0.5">Manage your personal information</p>
            </div>

            <div className="flex items-center gap-5">
              <div className="relative group">
                <Avatar name={currentUser.name} initials={currentUser.initials} size="xl" />
                <button className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" aria-label="Change avatar">
                  <Camera size={18} className="text-white" />
                </button>
              </div>
              <div>
                <p className="text-[15px] font-semibold text-[var(--text-primary)]">{currentUser.name}</p>
                <p className="text-[13px] text-[var(--text-secondary)]">{currentUser.email}</p>
                <Button variant="outline" size="sm" className="mt-2">Change Avatar</Button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input label="First Name" defaultValue="Alex" />
              <Input label="Last Name" defaultValue="Rivera" />
              <Input label="Email" type="email" defaultValue={currentUser.email} />
              <Input label="Phone" type="tel" defaultValue="+1 (555) 123-4567" />
            </div>

            <div>
              <label className="text-[13px] font-medium text-[var(--text-primary)] block mb-1.5">Bio</label>
              <textarea
                rows={3}
                defaultValue="Product designer and engineer building beautiful SaaS tools."
                className="w-full bg-[var(--bg-input)] text-[var(--text-primary)] border border-[var(--border-color)] rounded-[var(--radius-md)] px-3.5 py-2.5 text-[14px] focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-[var(--border-color)]">
              <Button variant="outline">Cancel</Button>
              <Button>Save Changes</Button>
            </div>
          </div>
        );

      case "security":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-[18px] font-semibold text-[var(--text-primary)]">Security</h2>
              <p className="text-[13px] text-[var(--text-secondary)] mt-0.5">Protect your account with passwords and 2FA</p>
            </div>

            <div className="card-base p-5 space-y-4">
              <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">Change Password</h3>
              <Input label="Current Password" type="password" placeholder="Enter current password" />
              <Input label="New Password" type="password" placeholder="Enter new password" />
              <Input label="Confirm Password" type="password" placeholder="Confirm new password" />
              <div className="flex justify-end">
                <Button>Update Password</Button>
              </div>
            </div>

            <div className="card-base p-5">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">Two-Factor Authentication</h3>
                  <p className="text-[13px] text-[var(--text-secondary)] mt-0.5">Add an extra layer of security</p>
                </div>
                <button
                  onClick={() => setTwoFA(!twoFA)}
                  className={`relative w-11 h-6 rounded-full transition-colors ${twoFA ? "bg-primary" : "bg-[var(--border-color)]"}`}
                  role="switch"
                  aria-checked={twoFA}
                  aria-label="Toggle two-factor authentication"
                >
                  <motion.div
                    className="absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm"
                    animate={{ left: twoFA ? 22 : 2 }}
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                </button>
              </div>
              {twoFA && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-4 p-4 bg-[var(--bg-hover)] rounded-[var(--radius-md)]"
                >
                  <p className="text-[13px] text-[var(--text-secondary)]">
                    Scan the QR code with your authenticator app to enable 2FA.
                  </p>
                  <div className="w-32 h-32 bg-[var(--bg-card)] rounded-[var(--radius-md)] border border-[var(--border-color)] mt-3 flex items-center justify-center">
                    <span className="text-[11px] text-[var(--text-tertiary)]">QR Code</span>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        );

      case "billing":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-[18px] font-semibold text-[var(--text-primary)]">Billing</h2>
              <p className="text-[13px] text-[var(--text-secondary)] mt-0.5">Manage your plan and payment methods</p>
            </div>

            <div className="card-base p-5 bg-gradient-to-r from-primary/5 to-secondary/5">
              <div className="flex items-center justify-between">
                <div>
                  <Badge variant="primary" className="mb-2">Current Plan</Badge>
                  <h3 className="text-[20px] font-bold text-[var(--text-primary)]">Pro Plan</h3>
                  <p className="text-[13px] text-[var(--text-secondary)]">$49/month · Billed annually</p>
                </div>
                <Button variant="outline">Upgrade Plan</Button>
              </div>
              <div className="mt-4">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[12px] text-[var(--text-secondary)]">Storage used</span>
                  <span className="text-[12px] font-medium text-[var(--text-primary)]">42 GB / 100 GB</span>
                </div>
                <div className="h-2 bg-[var(--bg-hover)] rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-primary to-secondary rounded-full" style={{ width: "42%" }} />
                </div>
              </div>
            </div>

            <div className="card-base p-5">
              <h3 className="text-[15px] font-semibold text-[var(--text-primary)] mb-3">Payment Method</h3>
              <div className="flex items-center gap-3 p-3 bg-[var(--bg-hover)] rounded-[var(--radius-md)]">
                <div className="w-10 h-7 bg-[var(--bg-card)] rounded border border-[var(--border-color)] flex items-center justify-center">
                  <CreditCard size={16} className="text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-[13px] font-medium text-[var(--text-primary)]">Visa ending in 4242</p>
                  <p className="text-[11px] text-[var(--text-tertiary)]">Expires 12/2027</p>
                </div>
                <Button variant="ghost" size="sm">Update</Button>
              </div>
            </div>
          </div>
        );

      case "notifications":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-[18px] font-semibold text-[var(--text-primary)]">Notifications</h2>
              <p className="text-[13px] text-[var(--text-secondary)] mt-0.5">Choose how you receive notifications</p>
            </div>

            <div className="card-base overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[var(--border-color)]">
                    <th className="text-left px-5 py-3 text-[12px] font-semibold text-[var(--text-secondary)]">Notification Type</th>
                    <th className="text-center px-5 py-3 text-[12px] font-semibold text-[var(--text-secondary)]"><Mail size={14} className="inline" /> Email</th>
                    <th className="text-center px-5 py-3 text-[12px] font-semibold text-[var(--text-secondary)]"><Bell size={14} className="inline" /> Push</th>
                    <th className="text-center px-5 py-3 text-[12px] font-semibold text-[var(--text-secondary)]"><Smartphone size={14} className="inline" /> SMS</th>
                  </tr>
                </thead>
                <tbody>
                  {notifCategories.map((cat) => (
                    <tr key={cat.label} className="border-b border-[var(--border-light)]">
                      <td className="px-5 py-3 text-[13px] text-[var(--text-primary)]">{cat.label}</td>
                      {["email", "push", "sms"].map((ch) => (
                        <td key={ch} className="text-center px-5 py-3">
                          <input
                            type="checkbox"
                            defaultChecked={cat[ch as keyof typeof cat] as boolean}
                            className="w-4 h-4 rounded border-[var(--border-color)] accent-[#5B6CFF]"
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case "appearance":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-[18px] font-semibold text-[var(--text-primary)]">Appearance</h2>
              <p className="text-[13px] text-[var(--text-secondary)] mt-0.5">Customize the look and feel</p>
            </div>

            <div className="card-base p-5">
              <h3 className="text-[15px] font-semibold text-[var(--text-primary)] mb-4">Theme</h3>
              <div className="grid grid-cols-3 gap-3">
                {(["light", "dark"] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTheme(t)}
                    className={`p-4 rounded-[var(--radius-lg)] border-2 transition-all text-center ${
                      theme === t ? "border-primary bg-primary/5" : "border-[var(--border-color)] hover:border-primary/30"
                    }`}
                  >
                    <div className={`w-full h-16 rounded-[var(--radius-md)] mb-2 ${t === "light" ? "bg-gray-100" : "bg-gray-800"}`}>
                      <div className={`w-full h-3 rounded-t-[var(--radius-md)] ${t === "light" ? "bg-white border-b border-gray-200" : "bg-gray-900"}`} />
                    </div>
                    <span className="text-[13px] font-medium text-[var(--text-primary)] capitalize">{t}</span>
                    {theme === t && <Check size={14} className="inline ml-1 text-primary" />}
                  </button>
                ))}
              </div>
            </div>

            <div className="card-base p-5">
              <h3 className="text-[15px] font-semibold text-[var(--text-primary)] mb-4">Accent Color</h3>
              <div className="flex gap-3">
                {["#5B6CFF", "#8B5CF6", "#00C2A8", "#EF4444", "#F59E0B", "#22C55E", "#3B82F6", "#EC4899"].map((c) => (
                  <button
                    key={c}
                    className={`w-8 h-8 rounded-full border-2 transition-all hover:scale-110 ${
                      c === "#5B6CFF" ? "border-[var(--text-primary)] scale-110" : "border-transparent"
                    }`}
                    style={{ background: c }}
                    aria-label={`Set accent color to ${c}`}
                  />
                ))}
              </div>
            </div>
          </div>
        );

      case "integrations":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-[18px] font-semibold text-[var(--text-primary)]">Integrations</h2>
              <p className="text-[13px] text-[var(--text-secondary)] mt-0.5">Connect your favorite tools</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {integrations.map((int) => (
                <div key={int.id} className="card-base p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-[var(--radius-md)] bg-[var(--bg-hover)] flex items-center justify-center shrink-0">
                    <Link2 size={18} className="text-[var(--text-secondary)]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-semibold text-[var(--text-primary)]">{int.name}</p>
                    <p className="text-[11px] text-[var(--text-tertiary)] truncate">{int.description}</p>
                  </div>
                  <Button
                    variant={int.connected ? "outline" : "primary"}
                    size="sm"
                  >
                    {int.connected ? "Connected" : "Connect"}
                  </Button>
                </div>
              ))}
            </div>
          </div>
        );

      case "api":
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-[18px] font-semibold text-[var(--text-primary)]">API Keys</h2>
                <p className="text-[13px] text-[var(--text-secondary)] mt-0.5">Manage your API keys for programmatic access</p>
              </div>
              <Button size="sm" icon={<Key size={14} />}>Generate Key</Button>
            </div>

            <div className="card-base overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[var(--border-color)]">
                    {["Name", "Key", "Created", "Last Used", ""].map((h) => (
                      <th key={h} className="text-left px-5 py-3 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {apiKeys.map((ak) => (
                    <tr key={ak.name} className="border-b border-[var(--border-light)] hover:bg-[var(--bg-hover)] transition-colors">
                      <td className="px-5 py-3 text-[13px] font-medium text-[var(--text-primary)]">{ak.name}</td>
                      <td className="px-5 py-3">
                        <code className="text-[12px] bg-[var(--bg-hover)] px-2 py-1 rounded font-mono text-[var(--text-secondary)]">{ak.key}</code>
                      </td>
                      <td className="px-5 py-3 text-[13px] text-[var(--text-secondary)]">{ak.created}</td>
                      <td className="px-5 py-3 text-[12px] text-[var(--text-tertiary)]">{ak.lastUsed}</td>
                      <td className="px-5 py-3">
                        <div className="flex gap-1">
                          <button className="p-1.5 rounded text-[var(--text-tertiary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-secondary)] transition-colors" aria-label="Copy key">
                            <Copy size={14} />
                          </button>
                          <button className="p-1.5 rounded text-[var(--text-tertiary)] hover:bg-danger-light hover:text-danger transition-colors" aria-label="Revoke key">
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case "danger":
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-[18px] font-semibold text-[var(--text-primary)]">Danger Zone</h2>
              <p className="text-[13px] text-[var(--text-secondary)] mt-0.5">Irreversible and destructive actions</p>
            </div>

            <div className="border-2 border-danger/20 rounded-[var(--radius-lg)] p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[14px] font-semibold text-[var(--text-primary)]">Delete Account</p>
                  <p className="text-[13px] text-[var(--text-secondary)]">
                    Permanently delete your account and all associated data. This cannot be undone.
                  </p>
                </div>
                <Button variant="danger" size="sm" icon={<Trash2 size={14} />} onClick={() => setShowDeleteModal(true)}>
                  Delete Account
                </Button>
              </div>
            </div>

            <Modal
              isOpen={showDeleteModal}
              onClose={() => setShowDeleteModal(false)}
              title="Delete Account"
              description="This action cannot be undone."
              size="sm"
            >
              <div className="space-y-4">
                <div className="p-3 bg-danger-light rounded-[var(--radius-md)]">
                  <p className="text-[13px] text-red-700">
                    All your data, projects, and team associations will be permanently deleted.
                  </p>
                </div>
                <Input label='Type "DELETE" to confirm' placeholder="DELETE" />
                <div className="flex gap-3 justify-end">
                  <Button variant="outline" onClick={() => setShowDeleteModal(false)}>Cancel</Button>
                  <Button variant="danger" icon={<Trash2 size={14} />}>Delete Forever</Button>
                </div>
              </div>
            </Modal>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="px-4 lg:px-6 py-6 max-w-[1600px] mx-auto space-y-6">
      <div>
        <Breadcrumb items={[{ label: "Dashboard", href: "/" }, { label: "Settings" }]} />
        <h1 className="text-[24px] font-bold text-[var(--text-primary)] tracking-tight mt-4">Settings</h1>
        <p className="text-[14px] text-[var(--text-secondary)] mt-0.5">Manage your account and preferences</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Settings Sidebar */}
        <nav className="lg:w-56 shrink-0" aria-label="Settings navigation">
          <div className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0">
            {sections.map((s) => {
              const Icon = s.icon;
              const isActive = activeSection === s.id;
              return (
                <button
                  key={s.id}
                  onClick={() => setActiveSection(s.id)}
                  className={`
                    flex items-center gap-2.5 px-3 py-2 rounded-[var(--radius-md)] text-[13px] font-medium
                    whitespace-nowrap transition-all
                    ${isActive
                      ? "bg-[var(--bg-active)] text-primary"
                      : "text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
                    }
                    ${s.id === "danger" ? "lg:mt-4 lg:border-t lg:border-[var(--border-color)] lg:pt-4 lg:rounded-t-none" : ""}
                  `}
                >
                  <Icon size={16} className={isActive ? "text-primary" : "text-[var(--text-tertiary)]"} />
                  {s.label}
                </button>
              );
            })}
          </div>
        </nav>

        {/* Settings Content */}
        <motion.div
          key={activeSection}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex-1 min-w-0"
        >
          {renderContent()}
        </motion.div>
      </div>
    </div>
  );
}
