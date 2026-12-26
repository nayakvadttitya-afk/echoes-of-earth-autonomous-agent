import "dotenv/config";
import express from "express";
import { z } from "zod";
import { createEpisodeDraft } from "./gemini.js";
import { saveEpisodeDraft } from "./store.js";

const app = express();
app.use(express.json({ limit: "1mb" }));

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "echoes-of-earth-agent", version: "0.1.0" });
});

app.post("/api/episodes/draft", async (req, res) => {
  const parsed = z.object({ topic: z.string().trim().min(5).max(500) }).safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Provide a topic between 5 and 500 characters." });
    return;
  }

  try {
    const episode = await createEpisodeDraft(parsed.data.topic);
    const id = await saveEpisodeDraft(episode);
    res.status(201).json({ id, status: "draft_created", approvalRequired: true, episode });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown generation error";
    res.status(500).json({ error: message });
  }
});

const port = Number(process.env.PORT ?? 8080);
app.listen(port, () => console.log(`ECHOES OF EARTH agent listening on port ${port}`));
