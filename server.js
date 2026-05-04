import dotenv from "dotenv";

// ✅ Load env FIRST
dotenv.config();

import express from "express";
import cors from "cors";
import { askAI } from "./src/services/groq.service.js";

const app = express();

app.use(cors({ origin: "*" }));
app.use(express.json());

// ✅ Debug (remove later if you want)
console.log("GROQ KEY:", process.env.GROQ_API_KEY ? "Loaded ✅" : "Missing ❌");

// Health check
app.get("/", (req, res) => {
  res.send("🚀 Backend is running successfully!");
});

// AI CHAT ROUTE
app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const reply = await askAI(message);

    res.json({ reply });
  } catch (err) {
    console.error("AI Error:", err);
    res.status(500).json({
      error: "AI error",
      details: err.message,
    });
  }
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});