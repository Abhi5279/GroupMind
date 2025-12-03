// import express from "express";
// import Message from "../models/Message.js";
// const router = express.Router();

// router.get("/", async (req, res) => {
//   const messages = await Message.find().sort({ createdAt: 1 });
//   res.json(messages);
// });

// router.post("/", async (req, res) => {
//   const { username, text } = req.body;
//   const newMsg = await Message.create({ username, text });
//   res.json(newMsg);
// });

// export default router;


import express from "express";

const router = express.Router();

// Store messages locally in memory (no database)
let messages = [];

// Get all messages
router.get("/", (req, res) => {
  res.json(messages);
});

// Post a new message
router.post("/", (req, res) => {
  const { username, text } = req.body;

  if (!username || !text) {
    return res.status(400).json({ error: "Username and text are required" });
  }

  const newMessage = {
    id: messages.length + 1,
    username,
    text,
    createdAt: new Date(),
  };

  messages.push(newMessage);
  res.status(201).json(newMessage);
});

export default router;