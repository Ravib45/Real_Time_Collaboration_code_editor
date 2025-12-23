import { Card, CardContent } from "@/components/ui/card"
import { Share2, Settings, Workflow, Terminal, Activity, Zap } from "lucide-react"
import type { ReactNode } from "react"

export default function Features() {
  return (
    <section className="relative w-full bg-[#020202] py-24 md:py-32 text-white border-t border-white/5">
      <div className="container mx-auto max-w-6xl px-6">

        {/* --- 1. HEADER WITH SYSTEM SPECS --- */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16 border-l-2 border-cyan-500/30 pl-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-cyan-500 font-mono text-xs tracking-widest uppercase">
              <Activity className="size-3" /> System Diagnostics
            </div>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase italic">
              Core <span className="text-cyan-500">Modules</span>
            </h2>
          </div>
          <p className="max-w-md text-gray-500 font-medium text-sm leading-relaxed md:text-right">
            Operating at sub-50ms latency across global edge nodes.
            All modules initialized and verified for real-time synchronization.
          </p>
        </div>

        {/* --- 2. BENTO GRID DESIGN --- */}
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-full md:h-[600px]">

          {/* Main Feature: Real-Time Sync (Large Box) */}
          <div className="md:col-span-2 md:row-span-2">
            <FeatureNode
              title="Real-Time Sync"
              label="SYN-01"
              desc="The core engine utilizing CRDTs for conflict-free multi-user editing with ultra-low latency overhead."
              icon={<Share2 className="size-8 text-cyan-400" />}
              status="Optimized"
              className="h-full bg-cyan-500/[0.03]"
            />
          </div>

          {/* Control (Wide Box) */}
          <div className="md:col-span-2">
            <FeatureNode
              title="Granular Control"
              label="CTRL-02"
              desc="Role-based permissions and workspace sandboxing for enterprise-grade safety."
              icon={<Settings className="size-6 text-cyan-400" />}
              status="Secure"
              className="h-full"
            />
          </div>

          {/* Workflow (Small Box) */}
          <div className="md:col-span-1">
            <FeatureNode
              title="Flow"
              label="WFK-03"
              desc="Automated commit triggers."
              icon={<Workflow className="size-6 text-cyan-400" />}
              status="Live"
              className="h-full"
            />
          </div>

          {/* Terminal Integration (Small Box) */}
          <div className="md:col-span-1">
            <FeatureNode
              title="CLI"
              label="TRM-04"
              desc="Native terminal tunneling."
              icon={<Terminal className="size-6 text-cyan-400" />}
              status="Active"
              className="h-full"
            />
          </div>

        </div>
      </div>
    </section>
  )
}

function FeatureNode({ title, label, desc, icon, status, className }: {
  title: string,
  label: string,
  desc: string,
  icon: ReactNode,
  status: string,
  className?: string
}) {
  return (
    <div className={`
      group relative flex flex-col justify-between p-8 
      rounded-2xl border border-white/5 bg-white/[0.01] 
      hover:border-cyan-500/40 transition-all duration-500
      ${className}
    `}>
      {/* Top Details */}
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <p className="text-[10px] font-mono text-cyan-500/50 group-hover:text-cyan-500 transition-colors">
            {label} //
          </p>
          <h3 className="text-xl font-bold uppercase tracking-tight text-white group-hover:text-cyan-400 transition-colors">
            {title}
          </h3>
        </div>
        <div className="p-3 rounded-xl bg-black border border-white/5 shadow-inner">
          {icon}
        </div>
      </div>

      {/* Center Spec Line (Static Accent) */}
      <div className="my-6 h-px w-full bg-gradient-to-r from-cyan-500/20 via-transparent to-transparent" />

      {/* Description & Status */}
      <div className="space-y-4">
        <p className="text-sm text-gray-500 leading-relaxed font-medium group-hover:text-gray-300 transition-colors">
          {desc}
        </p>

        <div className="flex items-center gap-4 pt-2">
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-white/5 border border-white/5">
            <div className="size-1 rounded-full bg-cyan-500" />
            <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">{status}</span>
          </div>
          <div className="flex-1 h-[2px] bg-white/5 overflow-hidden">
            <div className="h-full bg-cyan-500/40 w-1/3 group-hover:w-full transition-all duration-1000" />
          </div>
        </div>
      </div>

      {/* Corner Decorator */}
      <div className="absolute top-0 right-0 p-1">
        <div className="size-2 border-t border-r border-white/20 group-hover:border-cyan-500" />
      </div>
    </div>
  )
}