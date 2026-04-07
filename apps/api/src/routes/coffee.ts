import { Router } from "express";
import { prisma } from "../utils/prisma";

export const coffeeRouter = Router();

// GET /api/coffee/entries - list user's coffee entries
coffeeRouter.get("/entries", async (_req, res) => {
  // TODO: get userId from auth middleware
  return res.status(501).json({ error: "Not implemented yet" });
});

// POST /api/coffee/entries - create a new coffee entry
coffeeRouter.post("/entries", async (req, res) => {
  // TODO: create entry with cafe/bean linking
  return res.status(501).json({ error: "Not implemented yet" });
});

// GET /api/coffee/entries/:id
coffeeRouter.get("/entries/:id", async (req, res) => {
  const entry = await prisma.coffeeEntry.findUnique({
    where: { id: req.params.id },
    include: { cafe: true, bean: { include: { roaster: true } }, user: true },
  });

  if (!entry) return res.status(404).json({ error: "Entry not found" });
  return res.json(entry);
});

// GET /api/coffee/cafes/search - search cafes
coffeeRouter.get("/cafes/search", async (req, res) => {
  const { q } = req.query;
  if (!q || typeof q !== "string") {
    return res.status(400).json({ error: "Query parameter 'q' is required" });
  }

  const cafes = await prisma.cafe.findMany({
    where: { name: { contains: q, mode: "insensitive" } },
    take: 20,
  });

  return res.json(cafes);
});

// GET /api/coffee/beans/search - search beans
coffeeRouter.get("/beans/search", async (req, res) => {
  const { q } = req.query;
  if (!q || typeof q !== "string") {
    return res.status(400).json({ error: "Query parameter 'q' is required" });
  }

  const beans = await prisma.bean.findMany({
    where: { name: { contains: q, mode: "insensitive" } },
    include: { roaster: true },
    take: 20,
  });

  return res.json(beans);
});
