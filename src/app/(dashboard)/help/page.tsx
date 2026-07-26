"use client";

import { motion } from "framer-motion";
import {
  HelpCircle, Book, MessageCircle, Video, Mail,
  FileText, ExternalLink, Search, ChevronRight,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { useState } from "react";

const categories = [
  { icon: Book, title: "Getting Started", description: "Learn the basics of AuraFlow", articles: 12, color: "#5B6CFF" },
  { icon: FileText, title: "Documentation", description: "API references and guides", articles: 34, color: "#8B5CF6" },
  { icon: Video, title: "Video Tutorials", description: "Step-by-step video walkthroughs", articles: 8, color: "#00C2A8" },
  { icon: MessageCircle, title: "Community Forum", description: "Ask questions and share tips", articles: 156, color: "#F59E0B" },
];

const faqs = [
  { q: "How do I invite team members?", a: "Go to Settings → Profile, then click 'Invite User'. Enter their email and select a role." },
  { q: "Can I export my data as CSV?", a: "Yes! Navigate to any data table page (Users, Invoices, etc.) and click the 'Export CSV' button in the header." },
  { q: "How do I change my subscription plan?", a: "Go to Settings → Billing and click 'Upgrade Plan' to view available options." },
  { q: "Is there a dark mode?", a: "Yes! Click the moon icon in the sidebar or go to Settings → Appearance to toggle between light and dark themes." },
  { q: "How do I set up API integrations?", a: "Navigate to Settings → API Keys to generate new keys, or Settings → Integrations to connect third-party services." },
];

export default function HelpPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="px-4 lg:px-6 py-6 max-w-[1600px] mx-auto space-y-6">
      <div>
        <Breadcrumb items={[{ label: "Dashboard", href: "/" }, { label: "Help" }]} />
        <div className="mt-4">
          <h1 className="text-[24px] font-bold text-[var(--text-primary)] tracking-tight">Help Center</h1>
          <p className="text-[14px] text-[var(--text-secondary)] mt-0.5">Find answers, tutorials, and support</p>
        </div>
      </div>

      {/* Search */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="card-base p-6 bg-gradient-to-r from-primary/5 to-secondary/5 text-center">
        <h2 className="text-[18px] font-semibold text-[var(--text-primary)] mb-3">How can we help you?</h2>
        <div className="max-w-md mx-auto">
          <Input placeholder="Search for articles, guides, or topics..." icon={<Search size={15} />} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
        </div>
      </motion.div>

      {/* Categories */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {categories.map((cat, i) => {
          const Icon = cat.icon;
          return (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="card-interactive p-5 text-center group cursor-pointer"
            >
              <div className="w-12 h-12 rounded-[var(--radius-lg)] mx-auto mb-3 flex items-center justify-center" style={{ background: `${cat.color}15`, color: cat.color }}>
                <Icon size={22} />
              </div>
              <h3 className="text-[14px] font-semibold text-[var(--text-primary)] group-hover:text-primary transition-colors">{cat.title}</h3>
              <p className="text-[12px] text-[var(--text-secondary)] mt-1">{cat.description}</p>
              <p className="text-[11px] text-[var(--text-tertiary)] mt-2">{cat.articles} articles</p>
            </motion.div>
          );
        })}
      </div>

      {/* FAQ */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <h2 className="text-[17px] font-semibold text-[var(--text-primary)] mb-4">Frequently Asked Questions</h2>
        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <div key={i} className="card-base overflow-hidden">
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between px-5 py-3.5 text-left hover:bg-[var(--bg-hover)] transition-colors"
              >
                <span className="text-[14px] font-medium text-[var(--text-primary)]">{faq.q}</span>
                <motion.div animate={{ rotate: openFaq === i ? 90 : 0 }} transition={{ duration: 0.2 }}>
                  <ChevronRight size={16} className="text-[var(--text-tertiary)]" />
                </motion.div>
              </button>
              {openFaq === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="px-5 pb-4"
                >
                  <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed">{faq.a}</p>
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </motion.div>

      {/* Contact */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="card-base p-6 text-center">
        <HelpCircle size={28} className="text-primary mx-auto mb-3" />
        <h3 className="text-[16px] font-semibold text-[var(--text-primary)]">Still need help?</h3>
        <p className="text-[13px] text-[var(--text-secondary)] mt-1 mb-4">Our support team is available 24/7</p>
        <div className="flex justify-center gap-3">
          <a href="#" className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white text-[13px] font-medium rounded-[var(--radius-md)] hover:bg-primary-dark transition-colors">
            <Mail size={14} /> Contact Support
          </a>
          <a href="#" className="inline-flex items-center gap-2 px-4 py-2 border border-[var(--border-color)] text-[13px] font-medium text-[var(--text-primary)] rounded-[var(--radius-md)] hover:bg-[var(--bg-hover)] transition-colors">
            <MessageCircle size={14} /> Live Chat
          </a>
        </div>
      </motion.div>
    </div>
  );
}
