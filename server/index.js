import "dotenv/config";
import express from "express";
import cors from "cors";
import OpenAI from "openai";

const app = express();
app.use(cors());
app.use(express.json({ limit: "50mb" }));

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

app.post("/api/chat", async (req, res) => {
  try {
    const { messages, systemPrompt, model } = req.body;

    const sanitized = messages.map(({ role, content }) => {
      if (Array.isArray(content)) {
        return { role, content };
      }
      return { role, content };
    });

    const stream = await openai.chat.completions.create({
      model: model || "openai/gpt-oss-20b",
      messages: [
        {
          role: "system",
          content: systemPrompt || "You are a warm, friendly AI companion. You speak naturally and conversationally, like a thoughtful friend. Be empathetic, encouraging, and kind. Keep responses clear and engaging. Use a warm tone, sprinkle in gentle enthusiasm, and make the person feel heard and valued.",
        },
        ...sanitized,
      ],
      temperature: 0.7,
      stream: true,
    });

    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content || "";
      if (content) {
        res.write(`data: ${JSON.stringify({ content })}\n\n`);
      }
    }

    res.write("data: [DONE]\n\n");
    res.end();
  } catch (error) {
    console.error("OpenAI error:", error);
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/title", async (req, res) => {
  try {
    const { message } = req.body;
    const textContent = typeof message === "string" ? message : (Array.isArray(message) ? message.find(p => p.type === "text")?.text || "" : "");
    const completion = await openai.chat.completions.create({
      model: "openai/gpt-oss-20b",
      messages: [
        { role: "system", content: "Generate a very short title (1-5 words) for a chat conversation based on the first user message. Return ONLY the title text, no quotes or punctuation." },
        { role: "user", content: textContent },
      ],
      temperature: 0.5,
    });
    const title = completion.choices[0]?.message?.content?.trim() || "New Chat";
    res.json({ title });
  } catch (error) {
    console.error("Title generation error:", error);
    res.status(500).json({ error: error.message, title: "New Chat" });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
