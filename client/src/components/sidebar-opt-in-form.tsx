"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { History, Copy, LogOut, FileText } from "lucide-react"

export function SidebarOptInForm() {
  const router = useRouter();
  const [isNavigated, setIsNavigated] = useState(false);
  const [savedCode, setSavedCode] = useState<string | null>(null);
  const [roomId, setRoomId] = useState<string>("");

  // 1. Get the current Room ID and saved work on mount
  useEffect(() => {
    const currentUserData = localStorage.getItem("currentUser");
    if (currentUserData) {
      const data = JSON.parse(currentUserData);
      setRoomId(data.roomId);

      // Fetch the specific work saved by the CodeEditor
      const work = localStorage.getItem(`saved-work-${data.roomId}`);
      setSavedCode(work);
    }
  }, []);

  const handleCopyRoomId = () => {
    if (roomId) {
      navigator.clipboard.writeText(roomId);
      toast.success("Room ID copied to clipboard");
    } else {
      toast.error("No Room ID Found");
    }
  };

  const handleLeaveRoom = () => {
    const currentUserData = localStorage.getItem("currentUser");
    if (currentUserData) {
      const { roomId: currentRoom, name } = JSON.parse(currentUserData);
      const roomDataKey = `room-${currentRoom}`;
      const roomData = localStorage.getItem(roomDataKey);

      if (roomData) {
        const members = JSON.parse(roomData).members.filter(
          (member: { name: string }) => member.name !== name
        );
        localStorage.setItem(roomDataKey, JSON.stringify({ members }));
      }
      localStorage.removeItem("currentUser");
    }
    router.push("/");
    setIsNavigated(true);
  };

  useEffect(() => {
    if (isNavigated) {
      router.refresh();
      toast("You have left the room");
      setIsNavigated(false);
    }
  }, [isNavigated, router]);

  return (
    <Card className="bg-transparent border-none shadow-none p-0">
      <CardContent className="grid gap-3 p-0">

        {/* Show Previous Work Panel */}
        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              className="w-full bg-white/[0.05] border-white/10 hover:bg-white/[0.1] text-zinc-300 transition-all"
              size="sm"
              // Refresh content when opening
              onClick={() => setSavedCode(localStorage.getItem(`saved-work-${roomId}`))}
            >
              <History className="mr-2 h-4 w-4" />
              Show Saved Work
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-zinc-950 border-zinc-800 text-white w-[400px] sm:w-[540px]">
            <SheetHeader>
              <SheetTitle className="text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-emerald-400" />
                Saved Progress
              </SheetTitle>
              <SheetDescription className="text-zinc-400">
                This is the last auto-saved version of your code for Room: <span className="text-emerald-500 font-mono">{roomId}</span>
              </SheetDescription>
            </SheetHeader>

            <div className="mt-6 h-full pb-20">
              {savedCode ? (
                <div className="relative group h-full">
                  <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500/20 to-blue-500/20 rounded-lg blur opacity-25"></div>
                  <pre className="relative p-4 rounded-lg border border-white/10 bg-black/50 overflow-auto max-h-[70vh] font-mono text-sm text-emerald-50/90 custom-scrollbar">
                    <code>{savedCode}</code>
                  </pre>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="mt-4 text-zinc-500 hover:text-white"
                    onClick={() => {
                      navigator.clipboard.writeText(savedCode);
                      toast.success("Code copied from history");
                    }}
                  >
                    Copy this version
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <History className="w-12 h-12 text-zinc-800 mb-4" />
                  <p className="text-zinc-500 italic">No saved progress found for this room.</p>
                  <p className="text-zinc-600 text-xs mt-2">Start typing in the editor to auto-save.</p>
                </div>
              )}
            </div>
          </SheetContent>
        </Sheet>

        {/* Copy Room ID Button */}
        <Button
          type="button"
          className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold shadow-[0_0_15px_rgba(8,145,178,0.3)] border border-cyan-400/20 transition-all active:scale-95"
          size="sm"
          onClick={handleCopyRoomId}
        >
          <Copy className="mr-2 h-4 w-4" />
          Copy Room ID
        </Button>

        {/* Leave Room Button */}
        <Button
          type="button"
          className="w-full bg-white/[0.03] hover:bg-red-500/10 text-zinc-400 hover:text-red-400 border border-white/5 hover:border-red-500/20 transition-all"
          size="sm"
          onClick={handleLeaveRoom}
        >
          <LogOut className="mr-2 h-4 w-4" />
          Leave Room
        </Button>

      </CardContent>
    </Card>
  );
}