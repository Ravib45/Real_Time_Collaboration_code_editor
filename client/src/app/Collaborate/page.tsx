"use client";

import { Command, ChevronRight, ShieldCheck, Globe } from "lucide-react";
import { LoginForm } from "@/components/login";

export default function LoginPage() {
  return (
    <main className="relative min-h-screen w-full bg-white flex items-center justify-center p-6 overflow-hidden">

      {/* --- SUBTLE ARCHITECTURAL BACKGROUND --- */}
      <div className="absolute inset-0 z-0">
        {/* Very faint grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{ backgroundImage: `linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)`, backgroundSize: '40px 40px' }}
        />
        {/* Soft, professional gradient "wash" */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_50%_-20%,_rgba(120,119,198,0.1),_transparent_50%)]" />
      </div>

      <div className="relative z-10 w-full max-w-[440px] flex flex-col gap-8">

        {/* 1. BRANDING - Clean & Minimal */}
        <div className="flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-950 shadow-xl shadow-slate-200">
            <Command className="size-6 text-white" />
          </div>

          <div className="mt-6 space-y-2">
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
              Welcome back
            </h1>
            <p className="text-sm text-slate-500">
              Enter your credentials to access your secure workspace.
            </p>
          </div>
        </div>

        {/* 2. LOGIN CARD - Subtle Elevation */}
        <div className="bg-white border border-slate-200 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-2xl p-8">
          <LoginForm />

          <div className="mt-6">
            <button className="w-full flex items-center justify-center gap-2 py-2 text-xs font-medium text-slate-400 hover:text-slate-600 transition-colors">
              <span>Trouble signing in?</span>
              <ChevronRight className="size-3" />
            </button>
          </div>
        </div>

        {/* 3. TRUST BAR - Clean & Descriptive */}
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-400 uppercase tracking-wider">
            <ShieldCheck className="size-3.5 text-emerald-500/70" />
            Enterprise Security
          </div>

          <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-400 uppercase tracking-wider">
            <Globe className="size-3.5" />
            System Status: <span className="text-emerald-500">Normal</span>
          </div>
        </div>

        {/* 4. FOOTER */}
        <footer className="text-center">
          <p className="text-xs text-slate-400">
            &copy; 2025 Real-Time Engine. Built for professional teams.
          </p>
        </footer>
      </div>

      {/* Surface Grain - For a tactile, high-end paper feel */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </main>
  );
}