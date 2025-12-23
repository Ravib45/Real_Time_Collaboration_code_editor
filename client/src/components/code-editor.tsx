// "use client"

// import { executeCode } from "@/services/compilerAPI"
// import { toast } from "react-hot-toast"

// import { useState, useEffect } from "react"
// import Editor from "react-simple-code-editor"
// import Prism from "prismjs"
// import { initSocket } from "@/socket"
// import { useRouter } from "next/navigation"

// import "prismjs/components/prism-javascript"
// import "prismjs/components/prism-jsx"
// import "prismjs/components/prism-typescript"
// import "prismjs/components/prism-tsx"
// import "prismjs/components/prism-css"
// import "prismjs/components/prism-markup"

// import "prismjs/components/prism-c"
// import "prismjs/components/prism-cpp"
// import "prismjs/components/prism-java"
// import "prismjs/components/prism-python"
// import "prismjs/themes/prism-tomorrow.css"
// import { TypingIndicator } from "./typing-indicator"
// import { useRef, useCallback } from "react"

// export function CodeEditor({
//   value = "",
//   language = "javascript",
//   onChange,
//   roomId: propRoomId,
// }: {
//   value?: string
//   language?: string
//   onChange?: (value: string) => void
//   roomId?: string
// }) {
//   const [output, setOutput] = useState<string>("")
//   const [isExecuting, setIsExecuting] = useState(false)
//   const [code, setCode] = useState(value)
//   const [roomId, setRoomId] = useState<string | undefined>(propRoomId)
//   const [socket, setSocket] = useState<any>(null)
//   const router = useRouter()
//   const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
//   const [typingUsers, setTypingUsers] = useState<{ name: string; timestamp: number; }[]>([]);

//   interface LanguageMapping {
//     id: number;
//     name: string;
//     extensions: string[];
//     identifiers: string[];
//   }

//   const LANGUAGE_CONFIG: LanguageMapping[] = [
//     {
//       id: 105, // C++ (GCC 14.1.0)
//       name: "cpp",
//       extensions: [".cpp", ".hpp", ".cc", ".h"],
//       identifiers: ["#include", "using namespace", "cout", "cin"]
//     },
//     {
//       id: 102, // JavaScript (Node.js 22.08.0)
//       name: "javascript",
//       extensions: [".js"],
//       identifiers: ["const ", "let ", "function", "=>"]
//     },
//     {
//       id: 101, // TypeScript (5.6.2)
//       name: "typescript",
//       extensions: [".ts", ".tsx"],
//       identifiers: ["interface ", "type ", "namespace"]
//     },
//     {
//       id: 109, // Python (3.13.2)
//       name: "python",
//       extensions: [".py"],
//       identifiers: ["def ", "import ", "from ", "class "]
//     },
//     {
//       id: 91, // Java (JDK 17.0.6)
//       name: "java",
//       extensions: [".java"],
//       identifiers: ["public class", "import java", "package "]
//     }
//   ];

//   // Socket initialization effect
//   useEffect(() => {
//     const init = async () => {
//       const socketInstance = await initSocket()
//       setSocket(socketInstance)
//     }
//     init()

//     return () => {
//       if (socket) {
//         socket.disconnect()
//       }
//     }
//   }, [])

//   // Typing indicator setup
//   useEffect(() => {
//     if (!socket) return;

//     const handleUserTyping = ({ name }: { name: string }) => {
//       setTypingUsers(prev => {
//         const filtered = prev.filter(user => user.name !== name);
//         return [...filtered, { name, timestamp: Date.now() }];
//       });
//     };

//     const handleUserStoppedTyping = ({ name }: { name: string }) => {
//       setTypingUsers(prev => prev.filter(user => user.name !== name));
//     };

//     socket.on('userTyping', handleUserTyping);
//     socket.on('userStoppedTyping', handleUserStoppedTyping);

//     // Cleanup old typing indicators
//     const interval = setInterval(() => {
//       setTypingUsers(prev => prev.filter(user => Date.now() - user.timestamp < 3000));
//     }, 3000);

//     return () => {
//       socket.off('userTyping', handleUserTyping);
//       socket.off('userStoppedTyping', handleUserStoppedTyping);
//       clearInterval(interval);
//     };
//   }, [socket]);

//   // Debounced typing handler
//   const emitTyping = useCallback((name: string) => {
//     if (socket && roomId) {
//       socket.emit('userTyping', { roomId, name });

//       if (typingTimeoutRef.current) {
//         clearTimeout(typingTimeoutRef.current);
//       }

//       typingTimeoutRef.current = setTimeout(() => {
//         socket.emit('userStoppedTyping', { roomId, name });
//       }, 1500);
//     }
//   }, [socket, roomId]);



//   // Room ID effect
//   useEffect(() => {
//     if (!propRoomId) {
//       const currentUserData = localStorage.getItem("currentUser")
//       const storedRoomId = currentUserData ? JSON.parse(currentUserData).roomId : undefined
//       if (storedRoomId) {
//         setRoomId(storedRoomId)
//       } else {
//         console.error("Room ID is missing in both props and localStorage. Redirecting to login.")
//         router.push("/")
//       }
//     }
//   }, [propRoomId, router])

//   // Socket room management effect
//   useEffect(() => {
//     if (!socket || !roomId) {
//       return
//     }

//     const currentUserData = localStorage.getItem("currentUser")
//     const name = currentUserData ? JSON.parse(currentUserData).name : "Anonymous"

//     socket.emit("joinRoom", { roomId, name })

//     socket.on("codeUpdate", (updatedCode: string) => {
//       console.log("Received code update:", updatedCode)
//       setCode(updatedCode)
//     })

//     return () => {
//       socket.off("codeUpdate")
//       socket.emit("leaveRoom", roomId)
//     }
//   }, [socket, roomId])

//   // Code execution effect
//   useEffect(() => {
//     const detectLanguage = (code: string, defaultLang: string): number => {
//       // Find language by code content
//       for (const lang of LANGUAGE_CONFIG) {
//         if (lang.identifiers.some(id => code.includes(id))) {
//           return lang.id;
//         }
//       }

//       // Find language by selected language name
//       const selectedLang = LANGUAGE_CONFIG.find(l => l.name === defaultLang);
//       return selectedLang?.id || 102; // Default to Node.js if no match
//     };

//     const handleCodeExecution = async (e: KeyboardEvent) => {
//       if (e.ctrlKey && e.altKey && e.key.toLowerCase() === 'n') {
//         e.preventDefault();
//         setIsExecuting(true);

//         const languageId = detectLanguage(code, language);

//         try {
//           const result = await executeCode(code, languageId);
//           if (result.error) {
//             toast.error('Execution failed');
//             setOutput(result.error);
//           } else {
//             setOutput(result.output);
//             toast.success("Code executed successfully!");
//           }
//         } catch (error) {
//           toast.error("Failed to execute code");
//           setOutput(`Error: ${(error as Error).message}`);
//         } finally {
//           setIsExecuting(false);
//         }
//       }
//     };

//     document.addEventListener("keydown", handleCodeExecution);
//     return () => {
//       document.removeEventListener("keydown", handleCodeExecution);
//     };
//   }, [code, language]);

//   const handleValueChange = (newCode: string) => {
//     setCode(newCode);
//     onChange?.(newCode);

//     if (socket && roomId) {
//       // Emit code change (keep existing functionality)
//       console.log("Emitting code change:", newCode);
//       socket.emit("codeChange", { roomId, code: newCode });

//       // Handle typing indicator
//       const currentUser = localStorage.getItem("currentUser");
//       const name = currentUser ? JSON.parse(currentUser).name : "Anonymous";

//       // Emit typing event
//       socket.emit('userTyping', { roomId, name });

//       // Clear previous timeout if it exists
//       if (typingTimeoutRef.current) {
//         clearTimeout(typingTimeoutRef.current);
//       }

//       // Set new timeout to emit stopped typing
//       typingTimeoutRef.current = setTimeout(() => {
//         socket.emit('userStoppedTyping', { roomId, name });
//         typingTimeoutRef.current = null;
//       }, 1500);
//     }
//   };
//   // Determine which language to use for highlighting
//   const getLanguage = (lang: string) => {
//     switch (lang) {
//       case "javascript":
//         return Prism.languages.javascript
//       case "jsx":
//         return Prism.languages.jsx
//       case "typescript":
//         return Prism.languages.typescript
//       case "tsx":
//         return Prism.languages.tsx
//       case "css":
//         return Prism.languages.css
//       case "html":
//         return Prism.languages.markup
//       // Add new language cases
//       case "cpp":
//         return Prism.languages.cpp
//       case "java":
//         return Prism.languages.java
//       case "python":
//         return Prism.languages.python
//       default:
//         return Prism.languages.javascript
//     }
//   }

//   // Cleanup typing timeout on unmount
//   useEffect(() => {
//     return () => {
//       if (typingTimeoutRef.current) {
//         clearTimeout(typingTimeoutRef.current);
//       }
//     };
//   }, []);


//   return (
//     <div className="flex h-full">
//       <div className="w-3/4 h-full">
//         <Editor
//           value={code}
//           onValueChange={handleValueChange}
//           highlight={code => Prism.highlight(code, Prism.languages[language], language)}
//           padding={16}
//           style={{
//             fontFamily: '"Fira code", "Fira Mono", monospace',
//             fontSize: 18,
//             backgroundColor: "#2d2d2d",
//             minHeight: "500px",
//             height: "100%",
//             color: "#ccc",
//           }}
//           className="min-h-[500px] h-full w-full"
//         />
//       </div>
//       <div className="w-1/4 p-4 bg-[#2d2d2d]">
//         <h2 className="text-lg text-white mb-2"> User Terminal </h2>
//         <div className=" h-60px typing-indicator">
//           {typingUsers.map(user => (
//             <div key={user.name} className="typing-user">
//               <span>
//                 {user.name} is typing
//                 <div className="typing-dots">
//                   <div className="typing-dot"></div>
//                   <div className="typing-dot"></div>
//                   <div className="typing-dot"></div>
//                 </div>
//               </span>
//             </div>
//           ))}
//         </div>
//         {output && (
//           <div className="output-panel mt-4">
//             <h3 className="text-sm text-white mb-2">Output:</h3>
//             <pre className="whitespace-pre-wrap text-white ">{output}</pre>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// =========17.59============
// "use client";

// import React, { useState, useEffect, useRef, useCallback } from "react";
// import Editor from "react-simple-code-editor";
// import Prism from "prismjs";
// import { initSocket } from "@/socket";
// import { useRouter } from "next/navigation";
// import { MousePointer2, FileCode, Users, Share2, ShieldCheck } from "lucide-react";

// // Prism Language Support
// import "prismjs/components/prism-javascript";
// import "prismjs/components/prism-typescript";
// import "prismjs/components/prism-python";
// import "prismjs/components/prism-java";
// import "prismjs/components/prism-cpp";
// import "prismjs/themes/prism-tomorrow.css";

// interface RemoteCursor {
//   name: string;
//   x: number;
//   y: number;
//   color: string;
// }

// export function CodeEditor({
//   value = "",
//   language = "javascript",
//   onChange,
//   roomId: propRoomId,
// }: {
//   value?: string;
//   language?: string;
//   onChange?: (value: string) => void;
//   roomId?: string;
// }) {
//   const [code, setCode] = useState(value);
//   const [roomId, setRoomId] = useState<string | undefined>(propRoomId);
//   const [socket, setSocket] = useState<any>(null);
//   const [cursors, setCursors] = useState<Record<string, RemoteCursor>>({});

//   const router = useRouter();
//   const editorContainerRef = useRef<HTMLDivElement>(null);

//   // 1. Initialize Socket
//   useEffect(() => {
//     const init = async () => {
//       const socketInstance = await initSocket();
//       setSocket(socketInstance);
//     };
//     init();
//     return () => {
//       if (socket) socket.disconnect();
//     };
//   }, []);

//   // 2. Room & Identity Logic
//   useEffect(() => {
//     if (!propRoomId) {
//       const currentUserData = localStorage.getItem("currentUser");
//       const storedRoomId = currentUserData ? JSON.parse(currentUserData).roomId : undefined;
//       if (storedRoomId) {
//         setRoomId(storedRoomId);
//       } else {
//         router.push("/");
//       }
//     }
//   }, [propRoomId, router]);

//   // 3. Socket Real-time Listeners
//   useEffect(() => {
//     if (!socket || !roomId) return;

//     const currentUserData = localStorage.getItem("currentUser");
//     const user = currentUserData ? JSON.parse(currentUserData) : { name: "Anonymous" };

//     // Assign a random color if not exists
//     const userColor = user.color || `#${Math.floor(Math.random() * 16777215).toString(16)}`;

//     socket.emit("joinRoom", { roomId, name: user.name });

//     // Listen for Code Changes
//     socket.on("codeUpdate", (updatedCode: string) => {
//       setCode(updatedCode);
//     });

//     // Listen for Remote Cursors
//     socket.on("cursorUpdate", ({ userId, name, x, y, color }: any) => {
//       setCursors((prev) => ({
//         ...prev,
//         [userId]: { name, x, y, color },
//       }));
//     });

//     // Remove cursor when a user leaves
//     socket.on("userLeft", (userId: string) => {
//       setCursors((prev) => {
//         const newState = { ...prev };
//         delete newState[userId];
//         return newState;
//       });
//     });

//     return () => {
//       socket.off("codeUpdate");
//       socket.off("cursorUpdate");
//       socket.off("userLeft");
//     };
//   }, [socket, roomId]);

//   // 4. Local Handlers
//   const handleValueChange = (newCode: string) => {
//     setCode(newCode);
//     onChange?.(newCode);
//     if (socket && roomId) {
//       socket.emit("codeChange", { roomId, code: newCode });
//     }
//   };

//   const handleMouseMove = (e: React.MouseEvent) => {
//     if (!socket || !roomId || !editorContainerRef.current) return;

//     const rect = editorContainerRef.current.getBoundingClientRect();
//     const x = e.clientX - rect.left;
//     const y = e.clientY - rect.top;

//     const currentUserData = localStorage.getItem("currentUser");
//     const user = currentUserData ? JSON.parse(currentUserData) : { name: "Anonymous" };
//     const userColor = user.color || "#3b82f6";

//     socket.emit("cursorMove", {
//       roomId,
//       x,
//       y,
//       name: user.name,
//       color: userColor,
//     });
//   };

//   return (
//     <div className="flex flex-col h-screen bg-[#050505] text-zinc-300 select-none">

//       {/* HEADER SECTION */}
//       <header className="h-16 border-b border-white/5 bg-[#0c0c0e]/80 backdrop-blur-md flex items-center justify-between px-8 shrink-0">
//         <div className="flex items-center gap-4">
//           <div className="p-2.5 bg-blue-500/10 rounded-xl">
//             <FileCode className="w-5 h-5 text-blue-400" />
//           </div>
//           <div className="flex flex-col">
//             <span className="text-xs font-bold text-white tracking-tight">collaborative_session.js</span>
//             <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest">{language} Engine</span>
//           </div>
//         </div>

//         <div className="flex items-center gap-6">
//           {/* USER STACK */}
//           <div className="flex items-center -space-x-3">
//             {Object.values(cursors).map((c, i) => (
//               <div
//                 key={i}
//                 className="w-8 h-8 rounded-full border-2 border-[#0c0c0e] flex items-center justify-center text-[10px] font-bold text-white ring-1 ring-white/10"
//                 style={{ backgroundColor: c.color }}
//                 title={c.name}
//               >
//                 {c.name.charAt(0).toUpperCase()}
//               </div>
//             ))}
//             <div className="w-8 h-8 rounded-full bg-zinc-800 border-2 border-[#0c0c0e] flex items-center justify-center">
//               <Users className="w-3.5 h-3.5 text-zinc-400" />
//             </div>
//           </div>

//           <button className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-semibold transition-all border border-white/5">
//             <Share2 className="w-3.5 h-3.5" />
//             Share
//           </button>
//         </div>
//       </header>

//       {/* EDITOR SECTION */}
//       <main
//         ref={editorContainerRef}
//         onMouseMove={handleMouseMove}
//         className="flex-1 relative overflow-auto custom-scrollbar p-10 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-blue-900/10 via-transparent to-transparent"
//       >
//         {/* RENDER REMOTE CURSORS */}
//         {Object.entries(cursors).map(([id, cursor]) => (
//           <div
//             key={id}
//             className="absolute pointer-events-none z-[100] transition-all duration-100 ease-linear"
//             style={{ left: cursor.x, top: cursor.y }}
//           >
//             <MousePointer2 className="w-5 h-5" style={{ color: cursor.color, fill: cursor.color }} />
//             <div
//               className="ml-3 px-2 py-1 rounded-md text-[10px] font-bold text-white shadow-2xl backdrop-blur-md"
//               style={{ backgroundColor: cursor.color }}
//             >
//               {cursor.name}
//             </div>
//           </div>
//         ))}

//         {/* MAIN INPUT AREA */}
//         <div className="max-w-5xl mx-auto rounded-2xl border border-white/5 bg-[#0c0c0e]/40 shadow-2xl relative">
//           <div className="absolute top-4 right-6 flex items-center gap-2 opacity-30">
//             <ShieldCheck className="w-3 h-3 text-emerald-500" />
//             <span className="text-[9px] font-black uppercase tracking-[0.2em]">End-to-End Encrypted</span>
//           </div>

//           <Editor
//             value={code}
//             onValueChange={handleValueChange}
//             highlight={(code) => Prism.highlight(code, Prism.languages[language] || Prism.languages.javascript, language)}
//             padding={40}
//             style={{
//               fontFamily: '"Fira Code", "JetBrains Mono", monospace',
//               fontSize: 16,
//               lineHeight: "1.8",
//               backgroundColor: "transparent",
//               minHeight: "70vh",
//             }}
//             className="outline-none text-zinc-300"
//           />
//         </div>
//       </main>
//     </div>
//   );
// }





// "use client";

// import React, { useState, useEffect, useRef } from "react";
// import Editor from "react-simple-code-editor";
// import { initSocket } from "@/socket";
// import { useRouter } from "next/navigation";
// import { MousePointer2, FileCode, Users, Share2, ShieldCheck, Download } from "lucide-react";
// import Swal from 'sweetalert2';
// // --- CRITICAL: PRISM IMPORT ORDER ---
// import Prism from "prismjs";
// import "prismjs/components/prism-clike";
// import "prismjs/components/prism-javascript";
// import "prismjs/components/prism-markup";
// import "prismjs/components/prism-jsx";
// import "prismjs/components/prism-typescript";
// import "prismjs/components/prism-tsx";
// import "prismjs/components/prism-python";
// import "prismjs/components/prism-java";
// import "prismjs/components/prism-c";
// import "prismjs/components/prism-cpp";
// import "prismjs/themes/prism-tomorrow.css";

// interface RemoteCursor {
//   name: string;
//   x: number;
//   y: number;
//   color: string;
// }

// export default function CodeEditor({
//   value = "",
//   language = "javascript",
//   onChange,
//   roomId: propRoomId,
// }: {
//   value?: string;
//   language?: string;
//   onChange?: (value: string) => void;
//   roomId?: string;
// }) {
//   const [code, setCode] = useState(value);
//   const [roomId, setRoomId] = useState<string | undefined>(propRoomId);
//   const [socket, setSocket] = useState<any>(null);
//   const [cursors, setCursors] = useState<Record<string, RemoteCursor>>({});

//   const router = useRouter();
//   const editorContainerRef = useRef<HTMLDivElement>(null);

//   // 1. Initialize Socket
//   useEffect(() => {
//     let socketInstance: any;
//     const init = async () => {
//       socketInstance = await initSocket();
//       setSocket(socketInstance);
//     };
//     init();
//     return () => {
//       if (socketInstance) socketInstance.disconnect();
//     };
//   }, []);

//   // 2. Identity and Room Setup
//   useEffect(() => {
//     if (!propRoomId) {
//       const currentUserData = localStorage.getItem("currentUser");
//       const storedRoomId = currentUserData ? JSON.parse(currentUserData).roomId : undefined;
//       if (storedRoomId) {
//         setRoomId(storedRoomId);
//       } else {
//         router.push("/");
//       }
//     }
//   }, [propRoomId, router]);

//   // 3. Socket Listeners
//   useEffect(() => {
//     if (!socket || !roomId) return;

//     const currentUserData = localStorage.getItem("currentUser");
//     const user = currentUserData ? JSON.parse(currentUserData) : { name: "Anonymous" };

//     socket.emit("joinRoom", { roomId, name: user.name });

//     socket.on("codeUpdate", (updatedCode: string) => {
//       setCode(updatedCode);
//     });

//     socket.on("cursorUpdate", ({ userId, name, x, y, color }: any) => {
//       if (userId === socket.id) return; // Don't show your own remote cursor
//       setCursors((prev) => ({
//         ...prev,
//         [userId]: { name, x, y, color },
//       }));
//     });

//     socket.on("userLeft", (userId: string) => {
//       setCursors((prev) => {
//         const newState = { ...prev };
//         delete newState[userId];
//         return newState;
//       });
//     });

//     return () => {
//       socket.off("codeUpdate");
//       socket.off("cursorUpdate");
//       socket.off("userLeft");
//     };
//   }, [socket, roomId]);

//   // 4. Handlers
//   const handleValueChange = (newCode: string) => {
//     setCode(newCode);
//     onChange?.(newCode);
//     if (socket && roomId) {
//       socket.emit("codeChange", { roomId, code: newCode });
//     }
//   };

//   const handleMouseMove = (e: React.MouseEvent) => {
//     if (!socket || !roomId || !editorContainerRef.current) return;

//     const rect = editorContainerRef.current.getBoundingClientRect();
//     const x = e.clientX - rect.left;
//     const y = e.clientY - rect.top;

//     const currentUserData = localStorage.getItem("currentUser");
//     const user = currentUserData ? JSON.parse(currentUserData) : { name: "Anonymous" };
//     const userColor = user.color || "#3b82f6";

//     socket.emit("cursorMove", {
//       roomId,
//       x,
//       y,
//       name: user.name,
//       color: userColor,
//     });
//   };



//   // 1. Add this function inside your Page component
//   const handleShare = () => {
//     const shareUrl = `${window.location.origin}/Editor?roomId=${roomId}`;
//     const shareText = `Hey! Join my live coding session on Quantum IDE. Room: ${roomId}`;

//     // Try Native Share (Mobile / Modern Browsers)
//     if (navigator.share) {
//       navigator.share({
//         title: 'Quantum Collab IDE',
//         text: shareText,
//         url: shareUrl,
//       }).catch(console.error);
//     } else {
//       // Fallback: Direct WhatsApp Link
//       const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText + " " + shareUrl)}`;
//       window.open(whatsappUrl, '_blank');
//     }
//   };

//   // 1. Move the map OUTSIDE the component or at the top of the function 
//   // so the UI can access it for the button text
//   const extensionMap: Record<string, string> = {
//     javascript: "js",
//     typescript: "ts",
//     jsx: "jsx",
//     tsx: "tsx",
//     python: "py",
//     java: "java",
//     c: "c",
//     cpp: "cpp",
//     markup: "html",
//   };

//   // ... inside your component ...



//   // ... inside your component ...

//   const handleDownload = async () => {
//     const ext = extensionMap[language] || "txt";

//     // Show SweetAlert2 Popup
//     const { value: fileName } = await Swal.fire({
//       title: 'Name your file',
//       input: 'text',
//       inputLabel: `The extension .${ext} will be added automatically`,
//       inputValue: 'script',
//       showCancelButton: true,
//       background: '#0c0c0e', // Matches your header
//       color: '#fff',
//       confirmButtonColor: '#10b981', // Emerald-500
//       cancelButtonColor: '#3f3f46',
//       inputAttributes: {
//         autocapitalize: 'off'
//       },
//       customClass: {
//         popup: 'border border-white/10 rounded-2xl',
//         input: 'bg-zinc-900 border-white/10 text-white focus:ring-emerald-500'
//       }
//     });

//     // If user clicks "Download" and provides a name
//     if (fileName) {
//       const blob = new Blob([code], { type: "text/plain" });
//       const url = URL.createObjectURL(blob);
//       const link = document.createElement("a");
//       link.href = url;
//       link.download = `${fileName.trim()}.${ext}`;
//       document.body.appendChild(link);
//       link.click();
//       document.body.removeChild(link);
//       URL.revokeObjectURL(url);

//       // Optional: Success Toast
//       Swal.fire({
//         toast: true,
//         position: 'top-end',
//         icon: 'success',
//         title: 'Saved successfully',
//         showConfirmButton: false,
//         timer: 1500,
//         background: '#0c0c0e',
//         color: '#fff'
//       });
//     }
//   };
//   return (
//     <div className="flex flex-col h-screen bg-[#050505] text-zinc-300">

//       {/* HEADER */}
//       <header className="h-16 border-b border-white/5 bg-[#0c0c0e] flex items-center justify-between px-8 shrink-0">
//         <div className="flex items-center gap-4">
//           <div className="p-2 bg-blue-500/10 rounded-lg">
//             <FileCode className="w-5 h-5 text-blue-400" />
//           </div>
//           <div className="flex flex-col">
//             <span className="text-xs font-bold text-white tracking-widest uppercase">Collaborative Editor</span>
//             <span className="text-[10px] text-zinc-500 font-mono tracking-tighter">ROOM: {roomId}</span>
//           </div>
//         </div>

//         <div className="flex items-center gap-4">
//           <div className="flex items-center -space-x-2 mr-2">
//             {Object.values(cursors).map((c, i) => (
//               <div
//                 key={i}
//                 className="w-8 h-8 rounded-full border-2 border-[#0c0c0e] flex items-center justify-center text-[10px] font-bold text-white shadow-xl ring-1 ring-white/10"
//                 style={{ backgroundColor: c.color }}
//                 title={c.name}
//               >
//                 {c.name.charAt(0).toUpperCase()}
//               </div>
//             ))}
//             {/* <div className="w-8 h-8 rounded-full bg-zinc-800 border-2 border-[#0c0c0e] flex items-center justify-center">
//               <Users className="w-3.5 h-3.5 text-zinc-500" />
//             </div> */}
//             <button
//               onClick={handleDownload}
//               title={`Download .${extensionMap[language] || 'txt'}`}
//               className="p-2 text-zinc-500 hover:text-emerald-400 transition-colors active:scale-90"
//             >
//               <Download className="w-6 h-6" />
//             </button>
//           </div>
//           <button
//             onClick={handleShare}
//             className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold transition-all flex items-center gap-2 border border-white/10 group active:scale-95"
//           >
//             <Share2 className="w-3.5 h-3.5 text-blue-400 group-hover:rotate-12 transition-transform" />
//             Share Session
//           </button>
//         </div>
//       </header>

//       {/* WORKSPACE */}
//       <main
//         ref={editorContainerRef}
//         onMouseMove={handleMouseMove}
//         className="flex-1 relative overflow-auto custom-scrollbar p-6 lg:p-12 bg-[radial-gradient(circle_at_20%_30%,_rgba(59,130,246,0.05),_transparent)]"
//       >
//         {/* RENDER REMOTE CURSORS */}
//         {Object.entries(cursors).map(([id, cursor]) => (
//           <div
//             key={id}
//             className="absolute pointer-events-none z-[100] transition-all duration-100 ease-out"
//             style={{ left: cursor.x, top: cursor.y }}
//           >
//             <MousePointer2 className="w-4 h-4" style={{ color: cursor.color, fill: cursor.color }} />
//             <div
//               className="ml-3 px-2 py-0.5 rounded text-[10px] font-bold text-white shadow-2xl whitespace-nowrap animate-in fade-in zoom-in-95"
//               style={{ backgroundColor: cursor.color }}
//             >
//               {cursor.name}
//             </div>
//           </div>
//         ))}

//         {/* EDITOR AREA */}
//         <div className="max-w-5xl mx-auto rounded-2xl border border-white/5 bg-[#0c0c0e]/60 shadow-2xl relative backdrop-blur-sm min-h-full overflow-hidden">
//           {/* Header Badge */}
//           <div className="absolute top-4 right-6 flex items-center gap-2 opacity-30 select-none z-10">
//             <ShieldCheck className="w-3 h-3 text-emerald-500" />
//             <span className="text-[8px] font-black uppercase tracking-[0.2em]">Live Session Secured</span>
//           </div>

//           <div className="flex relative font-mono">
//             {/* LINE NUMBERS GUTTER */}
//             <div
//               className="select-none text-right pr-4 pl-4 pt-[40px] text-zinc-700 border-r border-white/5 bg-black/20"
//               style={{
//                 fontSize: 16,
//                 lineHeight: "1.8",
//                 minWidth: "3.5rem"
//               }}
//             >
//               {code.split("\n").map((_, i) => (
//                 <div key={i} className="h-[1.8em]">{i + 1}</div>
//               ))}
//             </div>

//             {/* ACTUAL EDITOR */}
//             <div className="flex-1 relative">
//               <Editor
//                 value={code}
//                 onValueChange={handleValueChange}
//                 highlight={(code) => {
//                   const langDef = Prism.languages[language] || Prism.languages.javascript;
//                   return Prism.highlight(code, langDef, language);
//                 }}
//                 padding={40}
//                 style={{
//                   fontFamily: '"Fira Code", monospace',
//                   fontSize: 16,
//                   lineHeight: "1.8",
//                   backgroundColor: "transparent",
//                   minHeight: "calc(100vh - 250px)",
//                 }}
//                 className="focus:outline-none"
//               />
//             </div>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// }



"use client";

import React, { useState, useEffect, useRef } from "react";
import Editor from "react-simple-code-editor";
import { initSocket } from "@/socket";
import { useRouter } from "next/navigation";
import { MousePointer2, FileCode, Share2, ShieldCheck, Download, Save, History } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import Swal from 'sweetalert2';
// --- PRISM IMPORTS ---
import Prism from "prismjs";
import "prismjs/components/prism-clike";
import "prismjs/components/prism-javascript";
import "prismjs/components/prism-markup";
import "prismjs/components/prism-jsx";
import "prismjs/components/prism-typescript";
import "prismjs/components/prism-tsx";
import "prismjs/components/prism-python";
import "prismjs/components/prism-java";
import "prismjs/components/prism-c";
import "prismjs/components/prism-cpp";
import "prismjs/themes/prism-tomorrow.css";

interface RemoteCursor {
  name: string;
  x: number;
  y: number;
  color: string;
}

export default function CodeEditor({
  value = "",
  language = "javascript",
  onChange,
  roomId: propRoomId,
}: {
  value?: string;
  language?: string;
  onChange?: (value: string) => void;
  roomId?: string;
}) {
  const [code, setCode] = useState(value);
  // Add this near line 45
  const [fileName, setFileName] = useState("index");
  const [extension, setExtension] = useState("js");
  const [roomId, setRoomId] = useState<string | undefined>(propRoomId);
  const [socket, setSocket] = useState<any>(null);
  const [cursors, setCursors] = useState<Record<string, RemoteCursor>>({});
  const [lastSaved, setLastSaved] = useState<string>("");

  const router = useRouter();
  const editorContainerRef = useRef<HTMLDivElement>(null);

  // Replace your handleMetadataChange with this:
  const handleMetadataChange = (name: string, ext: string) => {
    setFileName(name);
    setExtension(ext);

    if (socket && roomId) {
      socket.emit("file-metadata-change", { roomId, name, ext });
    }
  };
  // Initialize Socket
  useEffect(() => {
    let socketInstance: any;
    const init = async () => {
      socketInstance = await initSocket();
      setSocket(socketInstance);
    };
    init();
    return () => {
      if (socketInstance) socketInstance.disconnect();
    };
  }, []);

  // Persistence Logic: Load initial saved work or current room state
  useEffect(() => {
    const saved = localStorage.getItem(`saved-work-${propRoomId || roomId}`);
    if (saved) {
      setCode(saved);
      setLastSaved(new Date().toLocaleTimeString());
    }
  }, [roomId, propRoomId]);

  // Identity and Room Setup
  useEffect(() => {
    if (!propRoomId) {
      const currentUserData = localStorage.getItem("currentUser");
      const storedRoomId = currentUserData ? JSON.parse(currentUserData).roomId : undefined;
      if (storedRoomId) {
        setRoomId(storedRoomId);
      } else {
        router.push("/");
      }
    }
  }, [propRoomId, router]);

  // Socket Listeners
  useEffect(() => {
    if (!socket || !roomId) return;
    const currentUserData = localStorage.getItem("currentUser");
    const user = currentUserData ? JSON.parse(currentUserData) : { name: "Anonymous" };

    socket.emit("joinRoom", { roomId, name: user.name });
    socket.on("codeUpdate", (updatedCode: string) => {
      setCode(updatedCode);
    });

    socket.on("cursorUpdate", ({ userId, name, x, y, color }: any) => {
      if (userId === socket.id) return;
      setCursors((prev) => ({ ...prev, [userId]: { name, x, y, color } }));
    });

    socket.on("userLeft", (userId: string) => {
      setCursors((prev) => {
        const newState = { ...prev };
        delete newState[userId];
        return newState;
      });
      // Add this inside the useEffect that has socket listeners (around line 110)
      // ADD THIS LISTENER HERE
      socket.on("file-metadata-update", ({ name, ext }: { name: string; ext: string }) => {
        setFileName(name);
        setExtension(ext);
      });

    });

    return () => {
      socket.off("codeUpdate");
      socket.off("cursorUpdate");
      socket.off("userLeft");
      socket.off("file-metadata-update"); // <--- Add this
    };
  }, [socket, roomId]);

  // Handlers
  const handleValueChange = (newCode: string) => {
    setCode(newCode);
    onChange?.(newCode);

    // Auto-save to LocalStorage
    localStorage.setItem(`saved-work-${roomId}`, newCode);
    setLastSaved(new Date().toLocaleTimeString());

    if (socket && roomId) {
      socket.emit("codeChange", { roomId, code: newCode });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!socket || !roomId || !editorContainerRef.current) return;
    const rect = editorContainerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const currentUserData = localStorage.getItem("currentUser");
    const user = currentUserData ? JSON.parse(currentUserData) : { name: "Anonymous" };
    socket.emit("cursorMove", { roomId, x, y, name: user.name, color: user.color || "#3b82f6" });
  };

  const handleShare = () => {
    const shareUrl = `${window.location.origin}/Editor?roomId=${roomId}`;
    const shareText = `Hey! Join my live coding session on Quantum IDE. Room: ${roomId}`;
    if (navigator.share) {
      navigator.share({ title: 'Quantum Collab IDE', text: shareText, url: shareUrl }).catch(console.error);
    } else {
      window.open(`https://wa.me/?text=${encodeURIComponent(shareText + " " + shareUrl)}`, '_blank');
    }
  };

  const extensionMap: Record<string, string> = {
    javascript: "js", typescript: "ts", jsx: "jsx", tsx: "tsx",
    python: "py", java: "java", c: "c", cpp: "cpp", markup: "html",
  };

  const handleDownload = async () => {
    const ext = extensionMap[language] || "txt";
    const { value: fileName } = await Swal.fire({
      title: 'Name your file',
      input: 'text',
      inputLabel: `The extension .${ext} will be added automatically`,
      inputValue: 'script',
      showCancelButton: true,
      background: '#0c0c0e',
      color: '#fff',
      confirmButtonColor: '#10b981',
      customClass: {
        popup: 'border border-white/10 rounded-2xl',
        input: 'bg-zinc-900 border-white/10 text-white'
      }
    });

    if (fileName) {
      const blob = new Blob([code], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${fileName.trim()}.${ext}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#050505] text-zinc-300">
      {/* HEADER */}
      <header className="h-16 border-b border-white/5 bg-[#0c0c0e] flex items-center justify-between px-8 shrink-0">
        <div className="flex items-center gap-4">
          <div className="p-2 bg-blue-500/10 rounded-lg">
            <FileCode className="w-5 h-5 text-blue-400" />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-bold text-white tracking-widest uppercase">Collaborative Editor</span>
            <span className="text-[10px] text-zinc-500 font-mono tracking-tighter">ROOM: {roomId}</span>
          </div>
        </div>

        <div className="flex items-center gap-6">
          {/* NEW: Saved Work Section */}
          {/* Replace the old div with this Sheet Trigger */}
          <Sheet>
            <SheetTrigger asChild>
              <button className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/5 border border-emerald-500/10 hover:bg-emerald-500/10 transition-all cursor-pointer active:scale-95">
                <Save className="w-3 h-3 text-emerald-500" />
                <span className="text-[10px] font-medium text-emerald-500/80 uppercase tracking-tight">
                  Saved Work: {lastSaved || "In sync"}
                </span>
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-zinc-950 border-zinc-800 text-white w-[400px] sm:w-[540px]">
              <SheetHeader>
                <SheetTitle className="text-white flex items-center gap-2">
                  <History className="w-5 h-5 text-emerald-400" />
                  Saved Progress
                </SheetTitle>
                <SheetDescription className="text-zinc-400">
                  Last auto-saved version for Room: <span className="text-emerald-500 font-mono">{roomId}</span>
                </SheetDescription>
              </SheetHeader>

              <div className="mt-6">
                {code ? (
                  <div className="relative">
                    <pre className="p-4 rounded-lg border border-white/10 bg-black/50 overflow-auto max-h-[70vh] font-mono text-sm text-emerald-50/90">
                      <code>{code}</code>
                    </pre>
                    <Button
                      variant="outline"
                      size="sm"
                      className="mt-4 w-full border-emerald-500/20 hover:bg-emerald-500/10 text-emerald-500 font-bold tracking-wide transition-all"
                      onClick={() => {
                        navigator.clipboard.writeText(code);
                        // SweetAlert2 Toast Replacement
                        Swal.fire({
                          toast: true,
                          position: 'top-end',
                          icon: 'success',
                          iconColor: '#10b981',
                          title: 'Code copied to clipboard',
                          showConfirmButton: false,
                          timer: 2000,
                          background: '#0c0c0e',
                          color: '#fff',
                          customClass: {
                            popup: 'border border-emerald-500/20 rounded-xl'
                          }
                        });
                      }}
                    >
                      Copy Current Code
                    </Button>
                  </div>
                ) : (
                  <p className="text-zinc-500 italic text-center py-10">No code to display.</p>
                )}
              </div>
            </SheetContent>
          </Sheet>

          <div className="flex items-center gap-4">
            {/* ULTRA-SMALL FILE HEADER */}
            {/* <div className="flex items-center gap-1.5 px-4 py-1.5 border-b border-white/5 bg-black/20">
              <FileCode className="w-3 h-3 text-zinc-500" />
              <div className="flex items-center font-mono text-[11px]">
                <input
                  value={fileName}
                  onChange={(e) => handleMetadataChange(e.target.value, extension)}
                  style={{ width: `${fileName.length || 1}ch` }}
                  className="bg-transparent border-none outline-none text-zinc-400 hover:text-white transition-colors min-w-[20px]"
                  placeholder="name"
                />
                <span className="text-zinc-600">.</span>
                <input
                  value={extension}
                  onChange={(e) => handleMetadataChange(fileName, e.target.value)}
                  style={{ width: `${extension.length || 1}ch` }}
                  className="bg-transparent border-none outline-none text-emerald-600 hover:text-emerald-400 transition-colors min-w-[15px]"
                  placeholder="ext"
                />
              </div>
            </div> */}
            <div className="flex items-center -space-x-2 mr-2">
              {Object.values(cursors).map((c, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full border-2 border-[#0c0c0e] flex items-center justify-center text-[10px] font-bold text-white shadow-xl ring-1 ring-white/10 transition-all"
                  style={{ backgroundColor: c.color }}
                  title={c.name}
                >
                  {c.name.charAt(0).toUpperCase()}
                </div>
              ))}

              <button
                onClick={handleDownload}
                title={`Download .${extensionMap[language] || 'txt'}`}
                className="p-2 text-zinc-500 hover:text-emerald-400 transition-colors active:scale-90 ml-2"
              >
                <Download className="w-5 h-5" />
              </button>
            </div>

            <button
              onClick={handleShare}
              className="px-4 py-2 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-bold transition-all flex items-center gap-2 border border-white/10 group active:scale-95"
            >
              <Share2 className="w-3.5 h-3.5 text-blue-400 group-hover:rotate-12 transition-transform" />
              Share Session
            </button>
          </div>
        </div>
      </header>

      {/* WORKSPACE */}
      <main
        ref={editorContainerRef}
        onMouseMove={handleMouseMove}
        className="flex-1 relative overflow-auto custom-scrollbar p-6 lg:p-12 bg-[radial-gradient(circle_at_20%_30%,_rgba(59,130,246,0.05),_transparent)]"
      >
        {/* RENDER REMOTE CURSORS */}
        {Object.entries(cursors).map(([id, cursor]) => (
          <div
            key={id}
            className="absolute pointer-events-none z-[100] transition-all duration-100 ease-out"
            style={{ left: cursor.x, top: cursor.y }}
          >
            <MousePointer2 className="w-4 h-4" style={{ color: cursor.color, fill: cursor.color }} />
            <div
              className="ml-3 px-2 py-0.5 rounded text-[10px] font-bold text-white shadow-2xl whitespace-nowrap"
              style={{ backgroundColor: cursor.color }}
            >
              {cursor.name}
            </div>
          </div>
        ))}

        {/* EDITOR AREA */}
        <div className="max-w-5xl mx-auto rounded-2xl border border-white/5 bg-[#0c0c0e]/60 shadow-2xl relative backdrop-blur-sm min-h-full overflow-hidden">
          <div className="absolute top-4 right-6 flex items-center gap-2 opacity-30 select-none z-10">
            <ShieldCheck className="w-3 h-3 text-emerald-500" />
            <span className="text-[8px] font-black uppercase tracking-[0.2em]">Live Session Secured</span>
          </div>

          <div className="flex relative font-mono">
            {/* LINE NUMBERS */}
            <div
              className="select-none text-right pr-4 pl-4 pt-[40px] text-zinc-700 border-r border-white/5 bg-black/20"
              style={{ fontSize: 16, lineHeight: "1.8", minWidth: "3.5rem" }}
            >
              {code.split("\n").map((_, i) => (
                <div key={i} className="h-[1.8em]">{i + 1}</div>
              ))}
            </div>

            {/* EDITOR */}
            <div className="flex-1 relative">
              <Editor
                value={code}
                onValueChange={handleValueChange}
                highlight={(code) => {
                  const langDef = Prism.languages[language] || Prism.languages.javascript;
                  return Prism.highlight(code, langDef, language);
                }}
                padding={40}
                style={{
                  fontFamily: '"Fira Code", monospace',
                  fontSize: 16,
                  lineHeight: "1.8",
                  backgroundColor: "transparent",
                  minHeight: "calc(100vh - 250px)",
                }}
                className="focus:outline-none"
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}