"use client";

import { useEffect, useState } from "react";
import {
  Play, Code2, Terminal, Zap, Command, Activity,
  ChevronDown, Keyboard
} from "lucide-react";

import { Socket } from "socket.io-client";
import { AppSidebar } from "../../components/app-sidebar";
import CodeEditor from "../../components/code-editor";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { executeCode } from "@/services/compilerAPI";
import { initSocket } from "@/services/socket";

export default function Page() {
  const [roomId, setRoomId] = useState("default-room");
  const [userName, setUserName] = useState("Dev_User");
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("javascript");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState("");
  const [running, setRunning] = useState(false);
  const [isDropOpen, setIsDropOpen] = useState(false);
  const [messages, setMessages] = useState<{ user: string, text: string }[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [socket, setSocket] = useState<Socket | null>(null);

  const languages = [
    { id: "javascript", name: "JavaScript", icon: "JS" },
    { id: "python", name: "Python", icon: "PY" },
    { id: "java", name: "Java", icon: "JV" },
    { id: "cpp", name: "C++", icon: "C++" },
  ];

  useEffect(() => {
    const storedUser = localStorage.getItem("currentUser");
    let currentRoom = roomId;
    let currentName = userName;

    if (storedUser) {
      const parsed = JSON.parse(storedUser);
      currentRoom = parsed.roomId || "default-room";
      currentName = parsed.name || "Dev_User";
      setRoomId(currentRoom);
      setUserName(currentName);
    }

    const s: Socket = initSocket();
    setSocket(s);

    s.emit("joinRoom", { roomId: currentRoom, name: currentName });

    // BACKEND SYNC LISTENERS
    s.on("codeUpdate", (newCode: string) => setCode(newCode));
    s.on("languageUpdate", (newLang: string) => setLanguage(newLang));
    s.on("stdinUpdate", (newInput: string) => setInput(newInput));
    s.on("receiveMessage", (data: { user: string, text: string }) => {
      setMessages((prev) => [...prev, data]);
    });

    return () => {
      s.off("codeUpdate");
      s.off("languageUpdate");
      s.off("stdinUpdate");
      s.off("receiveMessage");
      s.disconnect();
    };
  }, []);

  const handleCodeChange = (newCode: string) => {
    setCode(newCode);
    socket?.emit("codeChange", { roomId, code: newCode });
  };

  const handleLanguageChange = (newLang: string) => {
    setLanguage(newLang);
    setIsDropOpen(false);
    socket?.emit("languageChange", { roomId, language: newLang });
  };

  const handleStdinChange = (val: string) => {
    setInput(val);
    socket?.emit("stdinChange", { roomId, stdin: val });
  };

  const sendMessage = () => {
    if (chatInput.trim() && socket) {
      const msgData = { user: userName, text: chatInput };
      socket.emit("sendMessage", { roomId, message: msgData });
      setMessages((prev) => [...prev, { user: "Me", text: chatInput }]);
      setChatInput("");
    }
  };

  const handleRun = async () => {
    setRunning(true);
    setOutput("");
    setError("");
    try {
      const result = await executeCode(code, language, input);
      setOutput(result.output);
      setError(result.error);
    } catch (err) {
      setError("System: Kernel Execution Failed.");
    } finally {
      setRunning(false);
    }
  };

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="bg-[#08080a] text-zinc-100 overflow-hidden flex flex-col h-screen">
        <header className="flex h-16 items-center justify-between border-b border-white/[0.03] px-8 bg-[#08080a]/80 backdrop-blur-xl shrink-0">
          <div className="flex items-center gap-6">
            <SidebarTrigger className="text-zinc-500 hover:text-white" />
            <div className="flex flex-col">
              <span className="text-[10px] font-black uppercase tracking-widest text-blue-500">Quantum</span>
              <span className="text-sm font-bold tracking-tight">Real-Time Collaborative Code Editor </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <button onClick={() => setIsDropOpen(!isDropOpen)} className="flex items-center gap-3 px-4 h-10 bg-white/[0.03] border border-white/[0.08] rounded-xl text-xs min-w-[140px]">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                <span className="flex-1 text-left">{languages.find(l => l.id === language)?.name}</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${isDropOpen ? 'rotate-180' : ''}`} />
              </button>
              {isDropOpen && (
                <div className="absolute top-full mt-2 right-0 w-full bg-[#121215] border border-white/[0.08] rounded-xl z-[520] py-1">
                  {languages.map((lang) => (
                    <button key={lang.id} onClick={() => handleLanguageChange(lang.id)} className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-white/[0.05] text-[11px]">
                      {lang.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button onClick={handleRun} disabled={running} className="flex items-center gap-2 px-6 py-2 bg-white text-black rounded-xl text-xs font-black uppercase tracking-wider transition-all active:scale-95 disabled:opacity-50">
              {running ? <Activity className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4 fill-current" />}
              {running ? "Compiling" : "Run Engine"}
            </button>
          </div>
        </header>

        <main className="flex-1 flex p-6 gap-6 h-[calc(100vh-4rem)] overflow-hidden">
          <div className="flex-1 flex flex-col gap-4 overflow-hidden">
            <div className="flex-1 flex flex-col rounded-2xl border border-white/[0.05] bg-[#0c0c0e]/60 backdrop-blur-md overflow-hidden relative shadow-2xl">
              <div className="flex-1 relative overflow-hidden">
                <CodeEditor value={code} onChange={handleCodeChange} language={language} roomId={roomId} />
              </div>
            </div>
            <div className="h-32 shrink-0 flex flex-col rounded-2xl border border-white/[0.05] bg-[#0c0c0e]/40 overflow-hidden">
              <textarea
                value={input}
                onChange={(e) => handleStdinChange(e.target.value)}
                placeholder="Data inputs..."
                className="flex-1 bg-transparent p-4 text-xs font-mono outline-none resize-none text-blue-100"
              />
            </div>
          </div>

          <div className="w-[340px] flex flex-col gap-6 shrink-0 h-full overflow-hidden">
            <div className="flex-[1] flex flex-col rounded-2xl border border-white/[0.05] bg-black overflow-hidden shadow-2xl">
              <div className="flex-1 p-6 font-mono text-[12px] overflow-y-auto">
                <pre className={`whitespace-pre-wrap break-all ${error ? 'text-red-400' : 'text-emerald-400/90'}`}>
                  {output || error || "> Ready for execution..."}
                </pre>
              </div>
            </div>

            <div className="flex-[1.2] rounded-2xl border border-white/[0.05] bg-[#0c0c0e]/60 flex flex-col overflow-hidden shadow-2xl">
              <div className="flex-1 p-4 overflow-y-auto space-y-4">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex flex-col ${msg.user === "Me" ? "items-end" : "items-start"}`}>
                    <span className="text-[8px] font-black text-zinc-600 mb-1 uppercase">{msg.user}</span>
                    <div className={`max-w-[85%] px-3 py-2 rounded-2xl text-[11px] ${msg.user === "Me" ? "bg-blue-600 text-white" : "bg-white/[0.05] text-zinc-300"}`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-3 border-t border-white/[0.05] flex gap-2">
                <input
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                  className="flex-1 bg-white/[0.03] border border-white/[0.05] rounded-xl px-4 py-2 text-[11px] outline-none"
                  placeholder="Send protocol..."
                />
                <button onClick={sendMessage} className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                  <Zap className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}