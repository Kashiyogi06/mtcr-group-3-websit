const express = require("express");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const fs = require("node:fs/promises");
const path = require("node:path");
const crypto = require("node:crypto");

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, "data");
const INQUIRIES_FILE = path.join(DATA_DIR, "inquiries.json");

app.use(helmet());
app.use(express.json({ limit: "20kb" }));
app.use(express.static(path.join(__dirname, "public")));

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { error: "Too many submissions. Please try again later." }
});

async function readInquiries() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    return JSON.parse(await fs.readFile(INQUIRIES_FILE, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
}

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "MTCR Group 3.0 website API" });
});

app.post("/api/contact", contactLimiter, async (req, res) => {
  try {
    const { name, email, phone = "", subject = "General enquiry", message } = req.body || {};
    const clean = value => typeof value === "string" ? value.trim() : "";

    const inquiry = {
      id: crypto.randomUUID(),
      name: clean(name),
      email: clean(email).toLowerCase(),
      phone: clean(phone),
      subject: clean(subject),
      message: clean(message),
      createdAt: new Date().toISOString()
    };

    if (inquiry.name.length < 2 || inquiry.name.length > 80) {
      return res.status(400).json({ error: "Please enter a name between 2 and 80 characters." });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inquiry.email) || inquiry.email.length > 160) {
      return res.status(400).json({ error: "Please enter a valid email address." });
    }
    if (inquiry.phone.length > 30 || inquiry.subject.length > 100 ||
        inquiry.message.length < 10 || inquiry.message.length > 2000) {
      return res.status(400).json({ error: "Please check the length of your form details." });
    }

    const inquiries = await readInquiries();
    inquiries.push(inquiry);
    await fs.writeFile(INQUIRIES_FILE, JSON.stringify(inquiries, null, 2), { mode: 0o600 });
    res.status(201).json({ message: "Thanks! Your enquiry has been received." });
  } catch (error) {
    console.error("Contact form error:", error);
    res.status(500).json({ error: "Unable to save your enquiry right now." });
  }
});

app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`MTCR Group 3.0 website running at http://localhost:${PORT}`);
});
