import { Router } from "express";

export const rankingRouter = Router();

// POST /api/rankings/compare - submit a head-to-head comparison
rankingRouter.post("/compare", async (_req, res) => {
  // TODO: Elo ranking logic
  // 1. Receive { entryAId, entryBId, winnerId }
  // 2. Calculate new Elo ratings for both entries
  // 3. Update ratings on CoffeeEntry records
  // 4. Create Ranking record
  // 5. Return updated entries
  return res.status(501).json({ error: "Not implemented yet" });
});

// GET /api/rankings/next - get next pair to compare
rankingRouter.get("/next", async (_req, res) => {
  // TODO: pick two entries the user hasn't compared yet
  return res.status(501).json({ error: "Not implemented yet" });
});

// GET /api/rankings/leaderboard - user's ranked coffee list
rankingRouter.get("/leaderboard", async (_req, res) => {
  // TODO: return user's entries sorted by Elo rating
  return res.status(501).json({ error: "Not implemented yet" });
});
