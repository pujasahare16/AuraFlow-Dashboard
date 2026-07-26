"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Lock, CircleDot, Monitor, ArrowRight, Zap, Shield, BarChart3 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      window.location.href = "/";
    }, 1500);
  };

  const features = [
    { icon: Zap, title: "Lightning Fast", desc: "Real-time analytics and insights delivered instantly" },
    { icon: Shield, title: "Enterprise Security", desc: "Bank-level encryption with 99.99% uptime guarantee" },
    { icon: BarChart3, title: "Smart Analytics", desc: "AI-powered insights to grow your business 10×" },
  ];

  return (
    <div className="min-h-screen flex">
      {/* Left Panel — Branding */}
      <div className="hidden lg:flex lg:w-[55%] relative overflow-hidden">
        {/* Gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#5B6CFF] via-[#7B5CF6] to-[#8B5CF6]" />

        {/* Decorative shapes */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/5 blur-sm" />
          <div className="absolute top-1/3 -left-16 w-80 h-80 rounded-full bg-white/5 blur-sm" />
          <div className="absolute bottom-12 right-12 w-64 h-64 rounded-full bg-white/5 blur-sm" />
          {/* Grid pattern */}
          <div className="absolute inset-0" style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }} />
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-[var(--radius-md)] bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/20">
              <span className="text-white font-bold text-[18px]">A</span>
            </div>
            <span className="text-white font-bold text-[22px]">AuraFlow</span>
          </motion.div>

          {/* Main headline */}
          <div className="max-w-md">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-[42px] font-bold text-white leading-[1.15] tracking-tight"
            >
              Build smarter.
              <br />
              <span className="text-white/70">Ship faster.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="text-[16px] text-white/60 mt-5 leading-relaxed"
            >
              The all-in-one platform that empowers teams to manage projects,
              track performance, and scale operations effortlessly.
            </motion.p>

            {/* Feature list */}
            <div className="mt-10 space-y-5">
              {features.map((feat, i) => (
                <motion.div
                  key={feat.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.5 + i * 0.12 }}
                  className="flex items-start gap-3.5"
                >
                  <div className="w-9 h-9 rounded-[var(--radius-sm)] bg-white/10 backdrop-blur-sm flex items-center justify-center shrink-0 border border-white/10">
                    <feat.icon size={17} className="text-white" />
                  </div>
                  <div>
                    <p className="text-[14px] font-semibold text-white">{feat.title}</p>
                    <p className="text-[13px] text-white/50 mt-0.5">{feat.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Floating glass cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="flex items-center gap-4"
          >
            <div className="glass rounded-[var(--radius-lg)] px-5 py-3 border border-white/10 bg-white/10 backdrop-blur-md">
              <p className="text-[24px] font-bold text-white">2.4M+</p>
              <p className="text-[12px] text-white/50">Tasks completed</p>
            </div>
            <div className="glass rounded-[var(--radius-lg)] px-5 py-3 border border-white/10 bg-white/10 backdrop-blur-md">
              <p className="text-[24px] font-bold text-white">99.9%</p>
              <p className="text-[12px] text-white/50">Uptime SLA</p>
            </div>
            <div className="glass rounded-[var(--radius-lg)] px-5 py-3 border border-white/10 bg-white/10 backdrop-blur-md">
              <p className="text-[24px] font-bold text-white">12K+</p>
              <p className="text-[12px] text-white/50">Active teams</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right Panel — Login Form */}
      <div className="flex-1 flex items-center justify-center bg-[var(--bg)] px-6 py-12">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full max-w-[400px]"
        >
          {/* Mobile logo */}
          <div className="flex items-center gap-2.5 mb-10 lg:hidden">
            <div className="w-9 h-9 rounded-[var(--radius-md)] bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <span className="text-white font-bold text-[16px]">A</span>
            </div>
            <span className="text-[18px] font-bold text-[var(--text-primary)]">AuraFlow</span>
          </div>

          <h1 className="text-[28px] font-bold text-[var(--text-primary)] tracking-tight">
            Welcome back
          </h1>
          <p className="text-[14px] text-[var(--text-secondary)] mt-1.5 mb-8">
            Sign in to your account to continue
          </p>

          {/* Social Buttons */}
          <div className="flex gap-3 mb-6">
            <button className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-[var(--radius-md)] border border-[var(--border-color)] bg-[var(--bg-card)] text-[13px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-hover)] hover:border-[var(--text-tertiary)] transition-all">
              <CircleDot size={16} />
              Google
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-[var(--radius-md)] border border-[var(--border-color)] bg-[var(--bg-card)] text-[13px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-hover)] hover:border-[var(--text-tertiary)] transition-all">
              <Monitor size={16} />
              Microsoft
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-[var(--border-color)]" />
            <span className="text-[12px] text-[var(--text-tertiary)] font-medium">or continue with email</span>
            <div className="flex-1 h-px bg-[var(--border-color)]" />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email"
              type="email"
              placeholder="you@company.com"
              icon={<Mail size={16} />}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              icon={<Lock size={16} />}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-[var(--border-color)] text-primary focus:ring-primary/20 accent-[#5B6CFF]"
                />
                <span className="text-[13px] text-[var(--text-secondary)]">Remember me</span>
              </label>
              <a href="#" className="text-[13px] text-primary font-medium hover:underline">
                Forgot password?
              </a>
            </div>

            <Button
              type="submit"
              fullWidth
              size="lg"
              loading={loading}
              iconRight={!loading ? <ArrowRight size={16} /> : undefined}
              className="mt-2 bg-gradient-to-r from-primary to-secondary hover:opacity-90"
            >
              Sign In
            </Button>
          </form>

          <p className="text-center text-[13px] text-[var(--text-secondary)] mt-8">
            Don&apos;t have an account?{" "}
            <Link href="/" className="text-primary font-medium hover:underline">
              Sign up for free
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
