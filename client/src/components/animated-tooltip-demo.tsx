"use client";
import { useEffect, useState } from "react";
import { initSocket } from "@/socket";
import { AnimatedTooltip } from "@/components/ui/animated-tooltip";

const profileImages = [
  "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=100&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=100&auto=format&fit=crop",
];

export default function AnimatedTooltipPreview() {
  const [teamMembers, setTeamMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let socket: any;

    const setupSocket = async () => {
      socket = await initSocket();
      const currentUserData = localStorage.getItem("currentUser");
      if (!currentUserData) {
        setLoading(false);
        return;
      }

      const { roomId, name } = JSON.parse(currentUserData);

      // We only emit joinRoom if the socket isn't already connected to the room
      socket.emit("joinRoom", { roomId, name });

      socket.on("updateRoom", (members: any[]) => {
        // FIX FOR DUPLICATES: Filter by unique names
        const uniqueMembers = Array.from(new Map(members.map(m => [m.name, m])).values());

        const formattedMembers = uniqueMembers.map((member: any, index: number) => ({
          id: index, // Use index for stable mapping
          name: member.name,
          designation: member.name === name ? "You (Owner)" : "Collaborator",
          image: profileImages[index % profileImages.length],
        }));

        setTeamMembers(formattedMembers);
        setLoading(false);
      });
    };

    setupSocket();

    return () => {
      if (socket) socket.off("updateRoom");
    };
  }, []);

  return (
    <div className="flex items-center gap-4 bg-zinc-900/40 backdrop-blur-md border border-white/5 px-4 py-2 rounded-2xl shadow-2xl">
      {loading ? (
        <div className="flex -space-x-3">
          {[1, 2].map((i) => (
            <div key={i} className="w-8 h-8 rounded-full border-2 border-zinc-900 bg-zinc-800 animate-pulse" />
          ))}
        </div>
      ) : (
        <>
          {/* Tooltip Container */}
          <div className="flex flex-row items-center justify-center">
            <AnimatedTooltip items={teamMembers} />
          </div>

          {/* Vertical Divider */}
          <div className="h-6 w-[1px] bg-white/10 mx-1" />

          {/* Active Status Badge */}
          <div className="flex items-center gap-2 pr-1">
            <div className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </div>
            <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">
              {teamMembers.length} Live
            </span>
          </div>
        </>
      )}
    </div>
  );
}