const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();

app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
  },
});

app.get("/", (req, res) => {
  res.send("Socket Server Running...");
});

io.on("connection", (socket) => {
  console.log("✅ Client Connected:", socket.id);

  socket.on("send-message", (message) => {
    console.log("📩 Message Received:", message);

    const messageWithSender = {
      ...message,
      senderId: socket.id,
    };

    io.emit("receive-message", messageWithSender);
  });

  socket.on("disconnect", () => {
    console.log("❌ Client Disconnected:", socket.id);
  });
});

const PORT = 5001;

server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});