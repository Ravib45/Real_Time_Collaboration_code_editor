"use client";

import type React from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { v4 as uuidV4 } from "uuid";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { KeyRound, User, ChevronRight, Fingerprint, Command } from "lucide-react";

export function LoginForm({ className, ...props }: React.ComponentPropsWithoutRef<"div">) {
  const [roomId, setRoomId] = useState("");
  const [name, setName] = useState("");
  const router = useRouter();

  const createNewRoom = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const id = uuidV4();
    setRoomId(id);
    toast.success("New access key generated successfully");
  };

  const handleJoinNow = (e: React.FormEvent) => {
    e.preventDefault();
    if (!roomId || !name) {
      toast.error("Credentials required for authentication");
      return;
    }
    // Logic remains same...
    const roomDataKey = `room-${roomId}`;
    const roomData = localStorage.getItem(roomDataKey);
    let members = roomData ? JSON.parse(roomData).members : [];

    if (!members.some((member: any) => member.name === name)) {
      const newUser = { name, roomId, peopleId: (members.length % 4) + 1 };
      members.push(newUser);
      localStorage.setItem(roomDataKey, JSON.stringify({ members }));
      localStorage.setItem("currentUser", JSON.stringify(newUser));
    } else {
      const existingUser = members.find((m: any) => m.name === name);
      localStorage.setItem("currentUser", JSON.stringify(existingUser));
    }
    toast.success("Identity verified. Entering workspace...");
    router.push("/Editor");
  };

  return (
    <div className={cn("w-full max-w-[420px] mx-auto", className)} {...props}>
      <div className="relative bg-white  shadow-[0_20px_50px_rgba(0,0,0,0.05)] overflow-hidden">

        {/* Subtle Accent Header */}
        <div className="h-1.5 w-full bg-slate-900" />

        <div className="p-8 space-y-8">
          {/* Header */}
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <h2 className="text-xl font-bold tracking-tight text-slate-900">Sign In</h2>
              <p className="text-xs font-medium text-slate-500">Access your collaborative environment</p>
            </div>
            <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100">
              <Command className="size-5 text-slate-400" />
            </div>
          </div>

          <form onSubmit={handleJoinNow} className="space-y-5">
            <div className="space-y-4">
              {/* ROOM ID INPUT */}
              <div className="space-y-2">
                <Label htmlFor="roomId" className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 ml-1">
                  Access Key
                </Label>
                <div className="relative group">
                  <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-slate-400 group-focus-within:text-slate-900 transition-colors" />
                  <Input
                    id="roomId"
                    value={roomId}
                    onChange={(e) => setRoomId(e.target.value)}
                    placeholder="xxxx-xxxx-xxxx"
                    className="h-12 pl-11 bg-slate-50 border-slate-200 rounded-xl focus-visible:ring-2 focus-visible:ring-slate-900/5 focus-visible:border-slate-900 transition-all placeholder:text-slate-300"
                    required
                  />
                </div>
              </div>

              {/* NAME INPUT */}
              <div className="space-y-2">
                <Label htmlFor="name" className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 ml-1">
                  Full Name
                </Label>
                <div className="relative group">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-slate-400 group-focus-within:text-slate-900 transition-colors" />
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="h-12 pl-11 bg-slate-50 border-slate-200 rounded-xl focus-visible:ring-2 focus-visible:ring-slate-900/5 focus-visible:border-slate-900 transition-all placeholder:text-slate-300"
                    required
                  />
                </div>
              </div>
            </div>

            <Button type="submit" className="w-full h-12 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl transition-all shadow-md active:scale-[0.98]">
              Join Session
              <ChevronRight className="ml-2 size-4" />
            </Button>

            <div className="relative py-2">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-slate-100" />
              </div>
              <div className="relative flex justify-center text-[10px] uppercase tracking-widest font-bold">
                <span className="bg-white px-4 text-slate-300">or</span>
              </div>
            </div>

            <button
              type="button"
              onClick={createNewRoom}
              className="w-full py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center justify-center gap-2 transition-colors"
            >
              Generate new access key
            </button>
          </form>
        </div>

        {/* Security Footer */}
        <div className="bg-slate-50/80 px-8 py-4 border-t border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Fingerprint className="size-3.5 text-slate-400" />
            <span className="text-[10px] font-medium text-slate-500 uppercase tracking-tight">Identity Protected</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-bold text-slate-600 uppercase">Live</span>
          </div>
        </div>
      </div>
    </div>
  );
}