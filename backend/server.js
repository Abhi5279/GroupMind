// import express from "express";
import dotenv from "dotenv";
// import cors from "cors";
import connectDB from "./config/db.js";



import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";
import { moderateMessage } from "./moderation/moderate.js";

const app = express();
app.use(cors());
app.use(express.json());

import authRoutes from "./routes/authRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
import complaintRoutes from "./routes/complaintRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";

dotenv.config();
connectDB();




app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/complaints", complaintRoutes);
// // app.use("/api/messages", messageRoutes);


// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on ${PORT}`));






// ✅ Create HTTP server
const server = http.createServer(app);

// ✅ Setup Socket.IO
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173", // your frontend
    methods: ["GET", "POST"],
  },
});

let messages = [];

// 🔹 Fetch all messages
app.get("/api/messages", (req, res) => {
  res.status(200).json(messages);
});

// 🔹 Post a new message (with moderation)
app.post("/api/messages", async (req, res) => {
  try {
    const { user, text } = req.body;
    if (!user || !text) {
      return res.status(400).json({ error: "User and text are required." });
    }

    // Moderate message
    const result = await moderateMessage(text);
    if (!result.safe) {
      return res.status(200).json({ safe: false, reason: result.reason });
    }

    const newMessage = { user, text, time: new Date().toLocaleTimeString() };
    messages.push(newMessage);

    // Broadcast to all clients
    io.emit("receiveMessage", newMessage);

    res.status(201).json({ safe: true, message: newMessage });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error." });
  }
});

// 🔹 Test moderation manually
app.post("/api/test-moderation", async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message text is required." });
    }

    const result = await moderateMessage(message);
    res.status(200).json(result);
  } catch (err) {
    console.error("Moderation test error:", err.message);
    res.status(500).json({ error: "Test failed" });
  }
});

// 🔹 Socket.IO connections
io.on("connection", (socket) => {
  console.log("🟢 User connected");

  socket.on("disconnect", () => {
    console.log("🔴 User disconnected");
  });
});

// 🔹 Start server
const PORT = 5000;
server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));