"use client"

import { MoreHorizontal, ChevronRight, type LucideIcon, Zap } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"

export function NavMain({
  items,
}: {
  items: {
    title: string
    url: string
    icon?: LucideIcon
    isActive?: boolean
    items?: {
      title: string
      url: string
    }[]
  }[]
}) {
  const { isMobile } = useSidebar()

  return (
    <SidebarGroup>
      <SidebarGroupLabel className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-2 px-4">
        Platform Core
      </SidebarGroupLabel>
      <SidebarMenu className="gap-1">
        {items.map((item) => (
          <DropdownMenu key={item.title}>
            <SidebarMenuItem>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton
                  className={`
                    group relative h-10 transition-all duration-300 rounded-lg px-3
                    hover:bg-cyan-500/5 hover:text-cyan-400
                    data-[state=open]:bg-white/[0.03] data-[state=open]:text-cyan-400
                  `}
                >
                  {/* Left Icon with Glow Effect */}
                  {item.icon && (
                    <item.icon className={`
                      size-4 mr-2 transition-transform duration-300 group-hover:scale-110 
                      ${item.isActive ? "text-cyan-400" : "text-gray-500"}
                    `} />
                  )}

                  {/* Title */}
                  <span className="text-sm font-semibold tracking-tight">{item.title}</span>

                  {/* Right Decorator */}
                  <div className="ml-auto flex items-center gap-2">
                    {item.isActive && (
                      <span className="size-1.5 rounded-full bg-cyan-500 animate-pulse shadow-[0_0_8px_#06b6d4]" />
                    )}
                    <ChevronRight className="size-3 text-gray-600 group-data-[state=open]:rotate-90 transition-transform" />
                  </div>

                  {/* Hover Border Glow */}
                  <div className="absolute inset-y-2 left-0 w-[2px] bg-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity rounded-full" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>

              {item.items?.length ? (
                <DropdownMenuContent
                  side={isMobile ? "bottom" : "right"}
                  align={isMobile ? "end" : "start"}
                  className="min-w-56 rounded-xl bg-[#0a0a0a]/95 border-white/5 backdrop-blur-xl p-2 shadow-[0_10px_40px_rgba(0,0,0,0.5)]"
                >
                  <div className="px-2 py-1.5 mb-1">
                    <p className="text-[10px] font-bold text-cyan-500 uppercase tracking-widest flex items-center gap-2">
                      <Zap className="size-3 fill-current" />
                      Quick Access
                    </p>
                  </div>
                  <DropdownMenuSeparator className="bg-white/5" />

                  {item.items.map((subItem) => (
                    <DropdownMenuItem asChild key={subItem.title}>
                      <a
                        href={subItem.url}
                        className="
                          flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-400 
                          hover:text-white hover:bg-white/5 transition-colors cursor-pointer
                          focus:bg-cyan-500/10 focus:text-cyan-400
                        "
                      >
                        <div className="size-1 rounded-full bg-gray-700 group-hover:bg-cyan-500" />
                        {subItem.title}
                      </a>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              ) : null}
            </SidebarMenuItem>
          </DropdownMenu>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  )
}



// "use client"

// import { MoreHorizontal, type LucideIcon } from "lucide-react"

// import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
// import { SidebarGroup, SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar } from "@/components/ui/sidebar"

// export function NavMain({
//   items,
// }: {
//   items: {
//     title: string
//     url: string
//     icon?: LucideIcon
//     isActive?: boolean
//     items?: {
//       title: string
//       url: string
//     }[]
//   }[]
// }) {
//   const { isMobile } = useSidebar()

//   return (
//     <SidebarGroup>
//       <SidebarMenu>
//         {items.map((item) => (
//           <DropdownMenu key={item.title}>
//             <SidebarMenuItem>
//               <DropdownMenuTrigger asChild>
//                 <SidebarMenuButton className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground">
//                   {item.title} <MoreHorizontal className="ml-auto" />
//                 </SidebarMenuButton>
//               </DropdownMenuTrigger>
//               {item.items?.length ? (
//                 <DropdownMenuContent
//                   side={isMobile ? "bottom" : "right"}
//                   align={isMobile ? "end" : "start"}
//                   className="min-w-56 rounded-lg"
//                 >
//                   {item.items.map((item) => (
//                     <DropdownMenuItem asChild key={item.title}>
//                       <a href={item.url}>{item.title}</a>
//                     </DropdownMenuItem>
//                   ))}
//                 </DropdownMenuContent>
//               ) : null}
//             </SidebarMenuItem>
//           </DropdownMenu>
//         ))}
//       </SidebarMenu>
//     </SidebarGroup>
//   )
// }
