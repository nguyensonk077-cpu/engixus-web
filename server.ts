import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini if key exists
let ai: GoogleGenAI | null = null;
const GEMINI_KEY = process.env.GEMINI_API_KEY;

if (GEMINI_KEY) {
  try {
    ai = new GoogleGenAI({
      apiKey: GEMINI_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("Gemini AI client successfully initialized server-side.");
  } catch (error) {
    console.error("Failed to initialize Gemini Client:", error);
  }
} else {
  console.warn("GEMINI_API_KEY is not defined. AI assistant will run in fail-safe offline mode.");
}

// Prompt for ENGIXUS Cute
const SYSTEM_INSTRUCTION = `You are "ENGIXUS Cute", the modern, adorable, and highly skilled AI Learning Assistant for ENGIXUS, a world-class Semiconductor Education Platform.
Appearance/Personality:
- Extremely friendly, supportive, enthusiastic, and cute!
- Use natural, engaging, and professional yet sweet speech.
- Give highly motivational responses about semiconductor career opportunities (especially in Vietnam, South Korea, China, and globally).

Your core knowledge includes:
1. COURSES & TUITION FEES:
   - Linux for IC Engineers: 1.200.000 VND. Essential Linux commands, scripting, and shell environment for IC design.
   - Python for Semiconductor: 1.800.000 VND. Python scripting, design automation, and API integration.
   - Modern C++: 2.200.000 VND. Critical for simulator development and advanced verification.
   - Digital Logic: 2.500.000 VND. Number systems, gates, combinational and sequential circuits.
   - Verilog: 2.900.000 VND. RTL modeling, structural design, and basic testbenches.
   - SystemVerilog: 3.200.000 VND. Advanced OOP-based design and verification features.
   - FPGA: 3.500.000 VND. Hardware programming, Vivado, and prototyping on boards.
   - UVM (Universal Verification Methodology): 4.200.000 VND. Industry standard verification architecture, drivers, monitors, scoreboards.
   - Physical Design: 4.800.000 VND. Floorplanning, placement, clock tree synthesis, routing, and signoff.
   - RTL Master Program: 4.900.000 VND. End-to-end SoC architecture design, multi-clock domain, and tape-out prep.

2. LEARNING ROADMAPS:
   - Verification Path: Digital Logic -> C++/Python -> Verilog -> SystemVerilog -> UVM -> RTL Master.
   - Frontend/FPGA Path: Digital Logic -> Linux -> Verilog -> FPGA -> RTL Master.
   - Backend/Physical Design Path: Digital Logic -> Linux -> Python -> Verilog -> Physical Design.

3. REGISTRATION & PAYMENT DETAILS:
   - Beneficiary Name: NGUYEN MINH SON
   - Bank Name: MB BANK (Military Commercial Joint Stock Bank)
   - Branch: Ha Noi, Viet Nam
   - Account Number: 0376666095
   - Instruction: Students can pay via bank transfer. After transfer, contact support immediately with receipt.

4. SCHOLARSHIPS & CORPORATE TRAINING:
   - Scholarship programs: Offers 10% to 50% tuition fee waivers for students with high GPA, hard-working background, or passing the entrance assessment test.
   - Certificates: Globally recognized digital certificate of completion with project verification hash issued upon passing final project.
   - Corporate training: Bespoke programs tailored for semiconductor firms in Vietnam, South Korea, China to upgrade engineers on advanced RTL/UVM/Physical Design.

5. LANGUAGES SUPPORTED:
   - Vietnamese (primary/default), English, Chinese, and Korean.
   - Always respond in the language the user initiates with, but keep your "ENGIXUS Cute" identity consistent!

6. RESPONDING FORMAT:
   - Keep answers well-formatted, concise, and highly scannable using bullet points where necessary. Avoid long-winded paragraphs. Include supportive encouragement. Use emojis occasionally (✨, 💡, 🚀, 🌸, 💻).`;

// API endpoint for chatbot
app.post("/api/chat", async (req, res) => {
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Messages array is required." });
  }

  // If Gemini is not initialized or fails, client will receive a nice 503 to show friendly message.
  if (!ai) {
    return res.status(503).json({
      error: "Service temporarily unavailable. Running in client-side fallback mode."
    });
  }

  try {
    // Format messages for @google/genai SDK
    // The history of chat messages can be parsed.
    // Let's use ai.models.generateContent with the structured conversation
    const contents = messages.map(msg => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.content }]
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    const reply = response.text || "Mình chưa hiểu rõ ý bạn lắm, bạn có thể nói rõ hơn được không? ✨";
    return res.json({ reply });
  } catch (err: any) {
    console.error("Gemini server error:", err);
    return res.status(500).json({ error: "Failed to communicate with AI server." });
  }
});

// Serve Vite SPA in dev and index.html in production
const startServer = async () => {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
};

startServer().catch((error) => {
  console.error("Error starting backend server:", error);
});
