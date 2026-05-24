import cors from "cors";
import express from "express";
import { mantras, categories, suggestedQuestions } from "../src/data/mantras.js";
import { createGuidance } from "../src/lib/guidance.js";

const app = express();
const port = process.env.PORT || 8787;

app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "rigvani-api" });
});

app.get("/api/mantras", (req, res) => {
  const query = String(req.query.q || "").toLowerCase();
  const category = String(req.query.category || "all");
  const filtered = mantras.filter((mantra) => {
    const categoryMatch = category === "all" || mantra.category === category;
    const haystack = [
      mantra.title,
      mantra.source,
      mantra.deity,
      mantra.meaningSimple,
      mantra.sanskrit,
      mantra.trans,
      ...mantra.tags
    ]
      .join(" ")
      .toLowerCase();

    return categoryMatch && (!query || haystack.includes(query));
  });

  res.json({ mantras: filtered, categories });
});

app.get("/api/mantras/:id", (req, res) => {
  const mantra = mantras.find((item) => item.id === req.params.id);
  if (!mantra) {
    res.status(404).json({ error: "Mantra not found" });
    return;
  }
  res.json({ mantra });
});

app.get("/api/questions", (_req, res) => {
  res.json({ questions: suggestedQuestions });
});

app.post("/api/guidance", (req, res) => {
  const message = String(req.body?.message || "").trim();
  if (!message) {
    res.status(400).json({ error: "Message is required" });
    return;
  }
  res.json({ guidance: createGuidance(message) });
});

import https from "https";
import { AUDIO } from "../src/data/mantras.js";

app.get("/api/audio/:id", (req, res) => {
  const url = AUDIO[req.params.id];
  if (!url) {
    res.status(404).json({ error: "Audio not found" });
    return;
  }
  
  // Basic proxy to stream from archive.org directly to client
  https.get(url, (proxyRes) => {
    // Forward relevant headers for HTML5 audio
    const headersToForward = [
      "content-type", 
      "content-length", 
      "accept-ranges", 
      "content-range"
    ];
    
    // Add CORS headers explicitly
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS");
    
    // Check for redirects
    if ([301, 302, 303, 307, 308].includes(proxyRes.statusCode)) {
      const redirectUrl = proxyRes.headers.location;
      if (!redirectUrl) {
        res.status(502).end();
        return;
      }
      https.get(redirectUrl, (redirectRes) => {
        headersToForward.forEach(h => {
          if (redirectRes.headers[h]) res.setHeader(h, redirectRes.headers[h]);
        });
        res.status(redirectRes.statusCode);
        redirectRes.pipe(res);
      }).on("error", () => res.status(502).end());
      return;
    }

    headersToForward.forEach(h => {
      if (proxyRes.headers[h]) res.setHeader(h, proxyRes.headers[h]);
    });
    res.status(proxyRes.statusCode);
    proxyRes.pipe(res);
  }).on("error", () => {
    res.status(502).end();
  });
});

app.listen(port, () => {
  console.log(`RigVani API running on http://localhost:${port}`);
});
