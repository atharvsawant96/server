const express = require("express");
const cors = require("cors");
const multer = require("multer");
const axios = require("axios");
const { request } = require("./util/request");
const { generate } = require("./util/generate");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Multer setup for file uploads
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
});

// Mock vulnerability patterns for demonstration
const vulnerabilityPatterns = {
  reentrancy: {
    pattern: /\.call\{value:\s*\w+\}.*balances\[\w+\]\s*[-=]/gs,
    severity: "HIGH",
    description: "Reentrancy vulnerability detected",
  },
  integerOverflow: {
    pattern: /\+\+|\+=|--|-=.*uint/gi,
    severity: "MEDIUM",
    description: "Potential integer overflow/underflow",
  },
  accessControl: {
    pattern: /function\s+\w+\s*\([^)]*\)\s*public(?!\s+view|pure)/gi,
    severity: "LOW",
    description: "Missing access control modifiers",
  },
};

// Routes
app.get("/api/health", (req, res) => {
  res.json({
    status: "Server is running",
    timestamp: new Date().toISOString(),
  });
});

// Smart Contract Analysis endpoint //done
app.post("/api/analyze-contract", async (req, res) => {
  try {
    const { code } = req.body;

    if (!code) {
      return res.status(400).json({ error: "Contract code is required" });
    }

    const requirement = [
      {
        role: "system",
        content: `You are a smart contract security analyzer.

Return ONLY valid JSON with this exact structure:
and do not include any explanations outside the JSON.
and do not adding any additional text.


{
 "vulnerabilities": [
    {
      "type": "string",
      "severity": "LOW|MEDIUM|HIGH",
      "description": "string",
      "line": 10,
      "suggestion": "string",
      "code": "string"
    }
 ],
 "riskScore": number,
 "riskLevel": "LOW|MEDIUM|HIGH",
 "securityMetrics": {
   "accessControl": number,
   "dataValidation": number,
   "errorHandling": number,
   "codeQuality": number
 },
 "suggestions": ["string"]
}`,
      },
      {
        role: "user",
        content: code,
      },
    ];

    // Mock analysis - replace with actual LLM API call
    const anal = await request(requirement);
    const analysis = JSON?.parse(anal);
    console.log("analysis", analysis);

    res.json({
      success: true,
      analysis,
      timestamp: "hello",
    });
  } catch (error) {
    console.error("Analysis error:", error);
    res.status(500).json({
      error: "Analysis failed",
      details: error.message,
    });
  }
});

app.post("/api/generate-contract", async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    const requirement = [
      {
        role: "assistant",
        content: `
        You are an expert Solidity smart contract developer.
        Your output must be ONLY the smart contract code.
        but if it relates to Solidity smart contracts answer accordingly,
        otherwise if the propmpt is about something else reply with "I can only generate Solidity smart contract code."
        if the prompt is ambiguous, ask for clarification.
        Provide the Solidity code based on the user's prompt.
        No explanation. No comments. No markdown formatting.
        `,
      },
      {
        role: "user",
        content: prompt,
      },
    ];

    const generatedContract = await generate(requirement);

    res.json({
      success: true,
      contract: generatedContract,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("Generation error:", error);
    res.status(500).json({
      success: false,
      error: "Contract generation failed",
      details: error.message,
    });
  }
});

// File upload endpoint
app.post("/api/upload-contract", upload.single("contract"), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const code = req.file.buffer.toString("utf8");
    res.json({
      success: true,
      code,
      filename: req.file.originalname,
    });
  } catch (error) {
    console.error("Upload error:", error);
    res.status(500).json({
      error: "File upload failed",
      details: error.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 SmartGuard Backend running on port ${PORT}`);
  console.log(`📡 API endpoints available at http://localhost:${PORT}/api`);
});
