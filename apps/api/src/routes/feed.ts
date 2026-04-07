import { Router } from "express";

export const feedRouter = Router();

// GET /api/feed - get activity feed for authenticated user
feedRouter.get("/", async (_req, res) => {
  // TODO: return feed items from people the user follows
  return res.status(501).json({ error: "Not implemented yet" });
});
