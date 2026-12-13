import { run } from "@encore.dev/sdk";
import express from "express";

const app = express();
app.get("/health", (_req, res) => {
  res.json({ ok: true });
});

await run(app);
