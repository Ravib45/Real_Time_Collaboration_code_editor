import Link from "next/link"
import { Terminal, Shield, Zap, Globe, Command, Cpu } from "lucide-react"

export default function FooterSection() {
  return (
    <footer className="py-20 md:py-28 bg-[#050505] text-white relative overflow-hidden w-full border-t border-white/5">
      {/* Background Grid & Spotlight Effects */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:30px_30px]"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[600px] h-[300px] bg-cyan-500/10 blur-[120px] rounded-full"></div>

      <div className="container mx-auto max-w-6xl px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-20">

          {/* Left Side: Branding & Description */}
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="flex aspect-square size-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 shadow-[0_0_30px_rgba(6,182,212,0.3)] border border-white/10">
                <Terminal className="size-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-cyan-500">Infrastructure</span>
                <span className="text-2xl font-bold tracking-tighter text-white uppercase">Real-Time Collaboration</span>
              </div>
            </div>
            <p className="text-gray-400 max-w-md leading-relaxed text-base">
              The next-generation collaborative coding environment. Built for speed,
              security, and seamless team synchronization.
            </p>

            {/* Added: Quick Status Badges */}
            <div className="flex gap-4">
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                <div className="size-1.5 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider">System Online</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20">
                <Cpu className="size-3 text-cyan-500" />
                <span className="text-[10px] font-bold text-cyan-500 uppercase tracking-wider">v1.0.0 Stable</span>
              </div>
            </div>
          </div>

          {/* Right Side: New Design Features Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-colors group">
              <Zap className="size-6 text-cyan-500 mb-4 group-hover:scale-110 transition-transform" />
              <h4 className="text-sm font-bold text-white mb-2">Ultra Low Latency</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Experience sub-50ms sync speeds across all regions.</p>
            </div>
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-colors group">
              <Shield className="size-6 text-cyan-500 mb-4 group-hover:scale-110 transition-transform" />
              <h4 className="text-sm font-bold text-white mb-2">End-to-End Security</h4>
              <p className="text-xs text-gray-500 leading-relaxed">Enterprise-grade encryption for every session.</p>
            </div>
          </div>
        </div>

        {/* Decorative Separator */}
        <div className="relative h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-12">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#050505] px-4">
            <Command className="size-4 text-gray-700" />
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-8 opacity-60">
          <div className="flex items-center gap-6 text-[11px] font-medium uppercase tracking-widest text-gray-400">
            <span className="hover:text-cyan-400 cursor-pointer transition-colors">Documentation</span>
            <span className="hover:text-cyan-400 cursor-pointer transition-colors">Security</span>
            <span className="hover:text-cyan-400 cursor-pointer transition-colors">Changelog</span>
          </div>

          <span className="text-gray-500 text-[11px] font-medium tracking-tight">
            © {new Date().getFullYear()} <span className="text-white font-semibold">Real-Time Collaboration</span>. Engineered for the future.
          </span>
        </div>
      </div>
    </footer>
  )
}