// import type * as React from "react"
// import { GalleryVerticalEnd } from "lucide-react"
// import { SidebarOptInForm } from "./sidebar-opt-in-form"
// import AnimatedTooltipPreview from "./animated-tooltip-demo"
// import {
//   Sidebar,
//   SidebarContent,
//   SidebarFooter,
//   SidebarHeader,
//   SidebarMenu,
//   SidebarMenuButton,
//   SidebarMenuItem,
//   SidebarRail,
// } from "@/components/ui/sidebar"


// export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
//   return (
//     <Sidebar {...props}>
//       <SidebarHeader>
//         <SidebarMenu>
//           <SidebarMenuItem>
//             <SidebarMenuButton size="lg" asChild>
//               <a href="#">
//                 <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
//                   <GalleryVerticalEnd className="size-4" />
//                 </div>
//                 <div className="flex flex-col gap-0.5 leading-none">
//                   <span className="font-semibold">XOR</span>
//                 </div>
//               </a>
//             </SidebarMenuButton>
//           </SidebarMenuItem>
//         </SidebarMenu>
//       </SidebarHeader>
//       <SidebarContent>
//         <div className="p-4">
//           <h3 className="mb-4 text-sm font-medium">Team Members</h3>
//           <AnimatedTooltipPreview />
//         </div>
//       </SidebarContent>
//       <SidebarFooter>
//         <div className="p-1">
//           <SidebarOptInForm />
//         </div>
//       </SidebarFooter>
//       <SidebarRail />
//     </Sidebar>
//   )
// }

import type * as React from "react"
import { GalleryVerticalEnd, Cpu, Users2, CircleDot } from "lucide-react"
import { SidebarOptInForm } from "./sidebar-opt-in-form"
import AnimatedTooltipPreview from "./animated-tooltip-demo"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar"

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar
      {...props}
      className="border-r border-white/5 bg-[#0c0c0e]/90 backdrop-blur-2xl"
    >
      <SidebarHeader className="pt-8 px-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" asChild className="hover:bg-transparent">
              <a href="#" className="flex items-center gap-3">
                {/* Logo with Cyan/Blue Pulsing Glow */}
                <div className="relative flex aspect-square size-10 items-center justify-center rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 shadow-[0_0_25px_rgba(6,182,212,0.4)]">
                  <Cpu className="size-5 text-white" />
                  <div className="absolute -top-1 -right-1 size-3 bg-emerald-500 rounded-full border-2 border-[#0c0c0e] animate-pulse" />
                </div>

                <div className="flex flex-col gap-0.5 leading-none">
                  <span className="text-[10px] font-black uppercase tracking-[0.25em] text-cyan-400">
                    Project
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.4)]">
                    Real-Time Collaboration
                  </span>
                </div>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent className="px-6 mt-8">
        <div className="relative group">
          {/* Section Header with New Color */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-md bg-cyan-500/10 text-cyan-400">
                <Users2 className="size-4" />
              </div>
              <h3 className="text-[11px] font-bold uppercase tracking-[0.15em] text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.4)]">
                Team Members
              </h3>
            </div>
            {/* Live indicator */}
            <div className="flex items-center gap-1.5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="text-[9px] text-emerald-500 font-bold tracking-widest uppercase">Live</span>
            </div>
          </div>

          {/* Tooltip Wrapper */}
          <div className="flex justify-start items-center bg-white/[0.02] border border-white/5 rounded-2xl p-4 py-6 hover:bg-white/[0.04] transition-all">
            <AnimatedTooltipPreview />
          </div>
        </div>
      </SidebarContent>

      <SidebarFooter className="pb-10 px-6">
        <div className="space-y-4">
          <div className="h-px w-full bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
          <SidebarOptInForm />
        </div>
      </SidebarFooter>

      <SidebarRail className="hover:after:bg-cyan-500/30" />
    </Sidebar>
  )
}