// const express = require("express");
// const http = require("http");
// const { Server } = require("socket.io");
// const cors = require("cors");

// const app = express();

// // CORS
// app.use(
//   cors({
//     origin: process.env.FRONTEND_URL || "http://localhost:3000",
//     methods: ["GET", "POST"],
//     credentials: true,
//   })
// );

// // Create HTTP server
// const server = http.createServer(app);

// // Create Socket.IO server
// const io = new Server(server, {
//   cors: {
//     origin: process.env.FRONTEND_URL || "http://localhost:3000",
//     methods: ["GET", "POST"],
//     credentials: true,
//   },
// });

// // Health check
// app.get("/", (req, res) => {
//   res.send("XOR Backend is running!");
// });

// // --------------------
// // In-memory stores
// // --------------------
// const rooms = {};          // roomId -> users[]
// const roomCode = {};       // roomId -> code
// const roomProfiles = {};   // roomId -> profiles
// const roomLanguage = {};   // roomId -> language   ✅ NEW

// // --------------------
// // Socket.IO logic
// // --------------------
// io.on("connection", (socket) => {
//   console.log("✅ User connected:", socket.id);

//   // --------------------
//   // JOIN ROOM
//   // --------------------
//   socket.on("joinRoom", ({ roomId, name }) => {
//     try {
//       if (!roomId || !name) {
//         console.error("❌ Invalid joinRoom payload");
//         return;
//       }

//       console.log(`${name} joining room ${roomId}`);

//       // Create room if not exists
//       if (!rooms[roomId]) {
//         rooms[roomId] = [];
//         roomCode[roomId] = "";
//         roomProfiles[roomId] = {};
//         roomLanguage[roomId] = "javascript"; // ✅ default language
//         console.log(`🆕 Room created: ${roomId}`);
//       }

//       socket.join(roomId);

//       // Avoid duplicate user
//       const exists = rooms[roomId].some((u) => u.name === name);
//       if (!exists) {
//         const peopleId = (rooms[roomId].length % 4) + 1;

//         const user = {
//           id: socket.id,
//           name,
//           peopleId,
//         };

//         rooms[roomId].push(user);
//         roomProfiles[roomId][socket.id] = { name, peopleId };
//       }

//       // Send room data
//       io.to(roomId).emit("updateRoom", rooms[roomId]);
//       io.to(roomId).emit("updateProfiles", roomProfiles[roomId]);

//       // Send current code & language to joining user
//       socket.emit("codeUpdate", roomCode[roomId]);
//       socket.emit("languageUpdate", roomLanguage[roomId]);

//       console.log(`✅ ${name} joined room ${roomId}`);
//     } catch (err) {
//       console.error("joinRoom error:", err);
//     }
//   });

//   // --------------------
//   // CODE CHANGE
//   // --------------------
//   socket.on("codeChange", ({ roomId, code }) => {
//     if (!roomId) return;

//     roomCode[roomId] = code;
//     socket.to(roomId).emit("codeUpdate", code);
//   });

//   // --------------------
//   // LANGUAGE CHANGE ✅
//   // --------------------
//   socket.on("languageChange", ({ roomId, language }) => {
//     if (!roomId || !language) return;

//     roomLanguage[roomId] = language;
//     socket.to(roomId).emit("languageUpdate", language);
//   });

//   // --------------------
//   // TYPING INDICATOR
//   // --------------------
//   socket.on("userTyping", ({ roomId, name }) => {
//     if (!roomId || !name) return;
//     socket.to(roomId).emit("userTyping", { name });
//   });

//   socket.on("userStoppedTyping", ({ roomId, name }) => {
//     if (!roomId || !name) return;
//     socket.to(roomId).emit("userStoppedTyping", { name });
//   });

//   // --------------------
//   // DISCONNECT
//   // --------------------
//   socket.on("disconnect", () => {
//     for (const roomId in rooms) {
//       const index = rooms[roomId].findIndex(
//         (u) => u.id === socket.id
//       );

//       if (index !== -1) {
//         const user = rooms[roomId][index];
//         rooms[roomId].splice(index, 1);
//         delete roomProfiles[roomId][socket.id];

//         io.to(roomId).emit("updateRoom", rooms[roomId]);
//         io.to(roomId).emit("updateProfiles", roomProfiles[roomId]);

//         console.log(`❌ ${user.name} left room ${roomId}`);
//       }
//     }
//   });
// });

// // --------------------
// // START SERVER
// // --------------------
// const PORT = process.env.PORT || 5000;
// server.listen(PORT, "0.0.0.0", () => {
//   console.log(`🚀 Server running on http://localhost:${PORT}`);
// });


const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors({
  origin: process.env.FRONTEND_URL || "http://localhost:3000",
  methods: ["GET", "POST"],
  credentials: true,
}));

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    methods: ["GET", "POST"],
    credentials: true,
  },
});

// In-memory stores
const rooms = {};
const roomCode = {};
const roomProfiles = {};
const roomLanguage = {};
const roomStdin = {};

io.on("connection", (socket) => {
  console.log("✅ User connected:", socket.id);

  socket.on("joinRoom", ({ roomId, name }) => {
    if (!roomId || !name) return;

    if (!rooms[roomId]) {
      rooms[roomId] = [];
      roomCode[roomId] = "";
      roomProfiles[roomId] = {};
      roomLanguage[roomId] = "javascript";
      roomStdin[roomId] = "";
    }

    socket.join(roomId);

    const exists = rooms[roomId].some((u) => u.id === socket.id);
    if (!exists) {
      const peopleId = (rooms[roomId].length % 4) + 1;
      const user = { id: socket.id, name, peopleId };
      rooms[roomId].push(user);
      roomProfiles[roomId][socket.id] = { name, peopleId };
    }

    io.to(roomId).emit("updateRoom", rooms[roomId]);
    io.to(roomId).emit("updateProfiles", roomProfiles[roomId]);

    // Sync initial state to the new user
    socket.emit("codeUpdate", roomCode[roomId]);
    socket.emit("languageUpdate", roomLanguage[roomId]);
    socket.emit("stdinUpdate", roomStdin[roomId]);
  });

  socket.on("codeChange", ({ roomId, code }) => {
    roomCode[roomId] = code;
    socket.to(roomId).emit("codeUpdate", code);
  });

  socket.on("languageChange", ({ roomId, language }) => {
    roomLanguage[roomId] = language;
    socket.to(roomId).emit("languageUpdate", language);
  });

  socket.on("stdinChange", ({ roomId, stdin }) => {
    roomStdin[roomId] = stdin;
    socket.to(roomId).emit("stdinUpdate", stdin);
  });

  socket.on("sendMessage", ({ roomId, message }) => {
    socket.to(roomId).emit("receiveMessage", message);
  });

  socket.on("disconnect", () => {
    for (const roomId in rooms) {
      const index = rooms[roomId].findIndex((u) => u.id === socket.id);
      if (index !== -1) {
        rooms[roomId].splice(index, 1);
        delete roomProfiles[roomId][socket.id];
        io.to(roomId).emit("updateRoom", rooms[roomId]);
        io.to(roomId).emit("updateProfiles", roomProfiles[roomId]);
      }
    }
  });
  socket.on("cursorMove", (data) => {
    socket.to(data.roomId).emit("cursorUpdate", {
      userId: socket.id,
      ...data
    });
  });

  socket.on("disconnecting", () => {
    // Notify all rooms the user was in
    socket.rooms.forEach(room => {
      socket.to(room).emit("userLeft", socket.id);
    });
  });
});



io.on("connection", (socket) => {
  socket.on("file-metadata-change", ({ name, ext }) => {
    // Broadcast to everyone else in the session
    socket.to(roomId).emit("file-metadata-update", { name, ext });
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, "0.0.0.0", () => console.log(`🚀 Server on port ${PORT}`));