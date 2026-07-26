"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  MessageSquare, Search, Phone, Video, MoreHorizontal,
  Send, Paperclip, Smile, Image, Check, CheckCheck,
} from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Badge } from "@/components/ui/badge";

const conversations = [
  { id: 1, name: "Sarah Chen", initials: "SC", lastMessage: "Sure, I'll review the designs today!", time: "2 min ago", unread: 2, online: true },
  { id: 2, name: "Marcus Johnson", initials: "MJ", lastMessage: "The marketing campaign is ready for launch", time: "15 min ago", unread: 0, online: true },
  { id: 3, name: "Emily Nakamura", initials: "EN", lastMessage: "Can we schedule a design review?", time: "1 hr ago", unread: 1, online: false },
  { id: 4, name: "Priya Sharma", initials: "PS", lastMessage: "Deployment completed successfully ✅", time: "2 hr ago", unread: 0, online: true },
  { id: 5, name: "Tom Eriksson", initials: "TE", lastMessage: "Updated the component library", time: "3 hr ago", unread: 0, online: false },
  { id: 6, name: "Lisa Patel", initials: "LP", lastMessage: "Let me know about the sprint planning", time: "5 hr ago", unread: 0, online: false },
  { id: 7, name: "James Wilson", initials: "JW", lastMessage: "Budget approved for Q3", time: "Yesterday", unread: 0, online: false },
];

const messages = [
  { id: 1, sender: "Sarah Chen", initials: "SC", content: "Hey! I just finished the wireframes for the new dashboard. Want to take a look?", time: "10:30 AM", isMe: false },
  { id: 2, sender: "You", initials: "AR", content: "That sounds great! Yes, please share them.", time: "10:32 AM", isMe: true, read: true },
  { id: 3, sender: "Sarah Chen", initials: "SC", content: "Here they are. I focused on the data visualization section and the user flow for onboarding. Let me know what you think!", time: "10:35 AM", isMe: false },
  { id: 4, sender: "You", initials: "AR", content: "These look amazing! I love the chart layout. A couple of thoughts:\n\n1. Can we make the sidebar collapsible?\n2. The stat cards could use sparkline charts\n3. Let's add a command palette (Ctrl+K)", time: "10:42 AM", isMe: true, read: true },
  { id: 5, sender: "Sarah Chen", initials: "SC", content: "Great suggestions! I'll work on those updates. The collapsible sidebar is a must-have for sure.", time: "10:45 AM", isMe: false },
  { id: 6, sender: "Sarah Chen", initials: "SC", content: "Sure, I'll review the designs today!", time: "10:48 AM", isMe: false },
];

export default function MessagesPage() {
  const [activeChat, setActiveChat] = useState(conversations[0]);
  const [searchQuery, setSearchQuery] = useState("");
  const [messageText, setMessageText] = useState("");

  const filteredConversations = conversations.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="px-4 lg:px-6 py-6 max-w-[1600px] mx-auto space-y-4">
      <Breadcrumb items={[{ label: "Dashboard", href: "/" }, { label: "Messages" }]} />

      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="card-base overflow-hidden flex" style={{ height: "calc(100vh - 180px)" }}>
        {/* Conversations List */}
        <div className="w-[320px] border-r border-[var(--border-color)] flex flex-col shrink-0">
          <div className="p-4 border-b border-[var(--border-color)]">
            <h2 className="text-[16px] font-semibold text-[var(--text-primary)] mb-3">Messages</h2>
            <Input placeholder="Search conversations..." icon={<Search size={14} />} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
          </div>

          <div className="flex-1 overflow-y-auto">
            {filteredConversations.map((conv) => (
              <button
                key={conv.id}
                onClick={() => setActiveChat(conv)}
                className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${activeChat.id === conv.id ? "bg-[var(--bg-active)]" : "hover:bg-[var(--bg-hover)]"}`}
              >
                <Avatar name={conv.name} initials={conv.initials} size="sm" status={conv.online ? "online" : "offline"} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-[13px] font-semibold text-[var(--text-primary)] truncate">{conv.name}</p>
                    <span className="text-[10px] text-[var(--text-tertiary)] shrink-0">{conv.time}</span>
                  </div>
                  <p className="text-[12px] text-[var(--text-secondary)] truncate mt-0.5">{conv.lastMessage}</p>
                </div>
                {conv.unread > 0 && (
                  <span className="w-5 h-5 bg-primary text-white text-[10px] font-bold rounded-full flex items-center justify-center shrink-0">{conv.unread}</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {/* Chat Header */}
          <div className="flex items-center justify-between px-5 py-3 border-b border-[var(--border-color)]">
            <div className="flex items-center gap-3">
              <Avatar name={activeChat.name} initials={activeChat.initials} size="sm" status={activeChat.online ? "online" : "offline"} />
              <div>
                <p className="text-[14px] font-semibold text-[var(--text-primary)]">{activeChat.name}</p>
                <p className="text-[11px] text-[var(--text-tertiary)]">{activeChat.online ? "Online" : "Offline"}</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button className="p-2 rounded-[var(--radius-sm)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] transition-colors"><Phone size={16} /></button>
              <button className="p-2 rounded-[var(--radius-sm)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] transition-colors"><Video size={16} /></button>
              <button className="p-2 rounded-[var(--radius-sm)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] transition-colors"><MoreHorizontal size={16} /></button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.map((msg, i) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`flex gap-2.5 ${msg.isMe ? "flex-row-reverse" : ""}`}
              >
                {!msg.isMe && <Avatar name={msg.sender} initials={msg.initials} size="xs" />}
                <div className={`max-w-[70%] ${msg.isMe ? "text-right" : ""}`}>
                  <div className={`
                    inline-block px-3.5 py-2.5 rounded-[var(--radius-lg)] text-[13.5px] leading-relaxed whitespace-pre-line
                    ${msg.isMe
                      ? "bg-primary text-white rounded-br-[var(--radius-xs)]"
                      : "bg-[var(--bg-hover)] text-[var(--text-primary)] rounded-bl-[var(--radius-xs)]"
                    }
                  `}>
                    {msg.content}
                  </div>
                  <div className={`flex items-center gap-1 mt-1 ${msg.isMe ? "justify-end" : ""}`}>
                    <span className="text-[10px] text-[var(--text-tertiary)]">{msg.time}</span>
                    {msg.isMe && msg.read && <CheckCheck size={12} className="text-primary" />}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Message Input */}
          <div className="border-t border-[var(--border-color)] p-4">
            <div className="flex items-center gap-2 bg-[var(--bg-hover)] rounded-[var(--radius-lg)] px-4 py-2">
              <button className="p-1.5 text-[var(--text-tertiary)] hover:text-[var(--text-secondary)] transition-colors"><Paperclip size={16} /></button>
              <button className="p-1.5 text-[var(--text-tertiary)] hover:text-[var(--text-secondary)] transition-colors"><Image size={16} /></button>
              <input
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 bg-transparent text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none"
              />
              <button className="p-1.5 text-[var(--text-tertiary)] hover:text-[var(--text-secondary)] transition-colors"><Smile size={16} /></button>
              <button className="p-2 bg-primary text-white rounded-[var(--radius-md)] hover:bg-primary-dark transition-colors"><Send size={14} /></button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
