import express from "express";
import rateLimit from "express-rate-limit";
import { EventStore } from "./eventStore";
import { ReadModel } from "./readModel";
import { WriteService } from "./writeService";

export function createRouter() {
  const router = express.Router();

  const store = new EventStore();
  const read = new ReadModel();
  const write = new WriteService(store, read);

  // Rate limiter per IP for score submissions
  const scoreLimiter = rateLimit({
    windowMs: 60_000, // 1 minute
    max: 1, // 1 request per IP per window
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Too many requests, please try again later." },
  });

  // Submit score route with limiter and validation
  router.post("/scores", scoreLimiter, (req, res) => {
    const { playerId, gameId, score } = req.body;

    if (!playerId || !gameId || typeof score !== "number") {
      return res
        .status(400)
        .json({ error: "playerId, gameId, and score required" });
    }

    const MAX_SCORE = 1000;
    const MIN_SCORE = 0;

    if (score < MIN_SCORE || score > MAX_SCORE) {
      return res
        .status(400)
        .json({ error: `Score must be between ${MIN_SCORE} and ${MAX_SCORE}` });
    }

    const event = write.submitScore(playerId, gameId, score);
    res.status(201).json({ ok: true, event });
  });

  // Get leaderboard per game
  router.get("/leaderboard/:gameId/top10", (req, res) => {
    const { gameId } = req.params;
    res.json({ ok: true, top: read.getTop10(gameId) });
  });

  // Debug: view all events
  router.get("/events", (_req, res) => {
    res.json({ ok: true, events: store.all() });
  });

  return router;
}
