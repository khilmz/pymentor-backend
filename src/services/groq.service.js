import Groq from "groq-sdk";
import dotenv from "dotenv";

// ✅ FORCE LOAD .env inside this file too (fixes ESM issue)
dotenv.config({ path: "./.env" });

const apiKey = process.env.GROQ_API_KEY;

if (!apiKey) {
  throw new Error("GROQ_API_KEY is missing in .env file");
}

const client = new Groq({
  apiKey,
});

export async function askAI(prompt) {
  try {
    const response = await client.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [{ role: "user", content: prompt }],
    });

    return response.choices[0].message.content;
  } catch (err) {
    console.error("Groq API Error:", err);
    throw err;
  }
}