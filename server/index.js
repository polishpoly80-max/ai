import "dotenv/config";
import express from "express";
import cors from "cors";
import OpenAI from "openai";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { v4 as uuidv4 } from "uuid";
import { initDb, getDb, saveDb } from "./db.js";

const app = express();
app.use(cors());
app.use(express.json({ limit: "50mb" }));

const JWT_SECRET = process.env.JWT_SECRET || "axiom-secret-key-change-in-production";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

function authMiddleware(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ error: "No token provided" });
  }
  try {
    const decoded = jwt.verify(header.slice(7), JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
}

function getChatMessages(chatId, userId) {
  const db = getDb();
  const row = db.exec(`SELECT messages FROM chats WHERE id = ? AND user_id = ?`, [chatId, userId]);
  if (row.length === 0 || row[0].values.length === 0) return null;
  try { return JSON.parse(row[0].values[0][0]); } catch { return []; }
}

function updateChatMessages(chatId, userId, messages) {
  const db = getDb();
  db.run(`UPDATE chats SET messages = ? WHERE id = ? AND user_id = ?`, [JSON.stringify(messages), chatId, userId]);
  saveDb();
}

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

app.post("/api/auth/signup", async (req, res) => {
  try {
    const { name, email, password, companion } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: "Name, email, and password required" });
    }
    const db = getDb();
    const existing = db.exec(`SELECT id FROM users WHERE email = ?`, [email]);
    if (existing.length > 0 && existing[0].values.length > 0) {
      return res.status(400).json({ error: "Email already registered" });
    }
    const id = uuidv4();
    const hashed = await bcrypt.hash(password, 10);
    db.run(`INSERT INTO users (id, name, email, password, companion) VALUES (?, ?, ?, ?, ?)`, [id, name, email, hashed, companion || "nova"]);
    saveDb();
    const token = jwt.sign({ userId: id }, JWT_SECRET, { expiresIn: "30d" });
    res.json({ user: { id, name, email, companion: companion || "nova", avatar: "" }, token });
  } catch (error) {
    console.error("Signup error:", error);
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password required" });
    }
    const db = getDb();
    const rows = db.exec(`SELECT id, name, email, password, companion, avatar FROM users WHERE email = ?`, [email]);
    if (rows.length === 0 || rows[0].values.length === 0) {
      return res.status(401).json({ error: "Invalid email or password" });
    }
    const [id, name, userEmail, hashed, companion, avatar] = rows[0].values[0];
    const match = await bcrypt.compare(password, hashed);
    if (!match) {
      return res.status(401).json({ error: "Invalid email or password" });
    }
    const token = jwt.sign({ userId: id }, JWT_SECRET, { expiresIn: "30d" });
    res.json({ user: { id, name, email: userEmail, companion, avatar: avatar || "" }, token });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/sync/chats", authMiddleware, (req, res) => {
  try {
    const db = getDb();
    const rows = db.exec(`SELECT id, name, model, folder, incognito, created_at, messages FROM chats WHERE user_id = ? ORDER BY created_at DESC`, [req.userId]);
    const chats = rows.length > 0 ? rows[0].values.map((row) => ({
      id: row[0],
      name: row[1],
      model: row[2] || null,
      folder: row[3] || null,
      incognito: !!row[4],
      createdAt: new Date(row[5]).getTime(),
      messages: (() => { try { return JSON.parse(row[6] || "[]"); } catch { return []; } })(),
    })) : [];
    res.json({ chats });
  } catch (error) {
    console.error("Sync chats error:", error);
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/sync/chat", authMiddleware, (req, res) => {
  try {
    const { id, name, model, folder, incognito, messages } = req.body;
    if (!id) return res.status(400).json({ error: "Chat id required" });
    const db = getDb();
    const existing = db.exec(`SELECT id FROM chats WHERE id = ? AND user_id = ?`, [id, req.userId]);
    if (existing.length > 0 && existing[0].values.length > 0) {
      db.run(`UPDATE chats SET name = ?, model = ?, folder = ?, incognito = ?, messages = ? WHERE id = ? AND user_id = ?`,
        [name || "New Chat", model || "", folder || "", incognito ? 1 : 0, JSON.stringify(messages || []), id, req.userId]);
    } else {
      db.run(`INSERT INTO chats (id, user_id, name, model, folder, incognito, messages) VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [id, req.userId, name || "New Chat", model || "", folder || "", incognito ? 1 : 0, JSON.stringify(messages || [])]);
    }
    saveDb();
    res.json({ ok: true });
  } catch (error) {
    console.error("Sync chat error:", error);
    res.status(500).json({ error: error.message });
  }
});

app.delete("/api/sync/chat/:id", authMiddleware, (req, res) => {
  try {
    const db = getDb();
    db.run(`DELETE FROM chats WHERE id = ? AND user_id = ?`, [req.params.id, req.userId]);
    saveDb();
    res.json({ ok: true });
  } catch (error) {
    console.error("Delete chat error:", error);
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/sync/chats/batch", authMiddleware, (req, res) => {
  try {
    const { chats } = req.body;
    if (!Array.isArray(chats)) return res.status(400).json({ error: "Chats array required" });
    const db = getDb();
    for (const chat of chats) {
      const existing = db.exec(`SELECT id FROM chats WHERE id = ? AND user_id = ?`, [chat.id, req.userId]);
      if (existing.length > 0 && existing[0].values.length > 0) {
        db.run(`UPDATE chats SET name = ?, model = ?, folder = ?, incognito = ?, messages = ? WHERE id = ? AND user_id = ?`,
          [chat.name || "New Chat", chat.model || "", chat.folder || "", chat.incognito ? 1 : 0, JSON.stringify(chat.messages || []), chat.id, req.userId]);
      } else {
        db.run(`INSERT INTO chats (id, user_id, name, model, folder, incognito, messages) VALUES (?, ?, ?, ?, ?, ?, ?)`,
          [chat.id, req.userId, chat.name || "New Chat", chat.model || "", chat.folder || "", chat.incognito ? 1 : 0, JSON.stringify(chat.messages || [])]);
      }
    }
    saveDb();
    res.json({ ok: true });
  } catch (error) {
    console.error("Batch sync error:", error);
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/sync/user", authMiddleware, (req, res) => {
  try {
    const db = getDb();
    const rows = db.exec(`SELECT id, name, email, companion, avatar FROM users WHERE id = ?`, [req.userId]);
    if (rows.length === 0 || rows[0].values.length === 0) {
      return res.status(404).json({ error: "User not found" });
    }
    const [id, name, email, companion, avatar] = rows[0].values[0];
    res.json({ user: { id, name, email, companion, avatar: avatar || "" } });
  } catch (error) {
    console.error("Get user error:", error);
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/sync/user", authMiddleware, async (req, res) => {
  try {
    const { name, companion, avatar } = req.body;
    const db = getDb();
    if (name !== undefined) db.run(`UPDATE users SET name = ? WHERE id = ?`, [name, req.userId]);
    if (companion !== undefined) db.run(`UPDATE users SET companion = ? WHERE id = ?`, [companion, req.userId]);
    if (avatar !== undefined) db.run(`UPDATE users SET avatar = ? WHERE id = ?`, [avatar, req.userId]);
    saveDb();
    res.json({ ok: true });
  } catch (error) {
    console.error("Update user error:", error);
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/share", authMiddleware, (req, res) => {
  try {
    const { chatId } = req.body;
    if (!chatId) return res.status(400).json({ error: "Chat id required" });
    const db = getDb();
    const row = db.exec(`SELECT id FROM chats WHERE id = ? AND user_id = ?`, [chatId, req.userId]);
    if (row.length === 0 || row[0].values.length === 0) {
      return res.status(404).json({ error: "Chat not found" });
    }
    const token = uuidv4().slice(0, 8);
    db.run(`INSERT INTO shares (token, chat_id) VALUES (?, ?)`, [token, chatId]);
    saveDb();
    res.json({ token, url: `/share/${token}` });
  } catch (error) {
    console.error("Share error:", error);
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/share/:token", (req, res) => {
  try {
    const db = getDb();
    const rows = db.exec(`SELECT s.chat_id, s.created_at, c.name, c.messages FROM shares s JOIN chats c ON c.id = s.chat_id WHERE s.token = ?`, [req.params.token]);
    if (rows.length === 0 || rows[0].values.length === 0) {
      return res.status(404).json({ error: "Share not found" });
    }
    const [chatId, createdAt, name, messagesJson] = rows[0].values[0];
    const messages = (() => { try { return JSON.parse(messagesJson); } catch { return []; } })();
    res.json({ chat: { id: chatId, name, messages, sharedAt: createdAt } });
  } catch (error) {
    console.error("Get share error:", error);
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/web-search", async (req, res) => {
  try {
    const { query } = req.body;
    if (!query) return res.status(400).json({ error: "Query required" });
    const searchUrl = `https://api.duckduckgo.com/?q=${encodeURIComponent(query)}&format=json&no_html=1&skip_disambig=1`;
    const response = await fetch(searchUrl);
    const data = await response.json();
    const results = [];
    if (data.AbstractText) results.push({ title: "Abstract", snippet: data.AbstractText, url: data.AbstractURL || "" });
    if (data.RelatedTopics) {
      for (const topic of data.RelatedTopics.slice(0, 5)) {
        if (topic.Text) results.push({ title: topic.Text.split(" - ")[0] || "Result", snippet: topic.Text, url: topic.FirstURL || "" });
        if (topic.Topics) {
          for (const sub of topic.Topics.slice(0, 3)) {
            if (sub.Text) results.push({ title: sub.Text.split(" - ")[0] || "Result", snippet: sub.Text, url: sub.FirstURL || "" });
          }
        }
      }
    }
    res.json({ results });
  } catch (error) {
    console.error("Web search error:", error);
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3001;
await initDb();
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
