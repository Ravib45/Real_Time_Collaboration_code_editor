import { io, Socket } from "socket.io-client";

let socket: Socket | null = null;

export const initSocket = (): Socket => {
    if (!socket) {
        socket = io(process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000", {
            forceNew: true,
            reconnectionAttempts: Infinity,
            timeout: 10000,
            transports: ["websocket"],
        });
    }
    return socket;
};