import { Router } from "express";
import { prisma } from "../utils/prisma";

export const userRouter = Router();

// GET /api/users/:username - public profile
userRouter.get("/:username", async (req, res) => {
  const user = await prisma.user.findUnique({
    where: { username: req.params.username },
    select: {
      id: true,
      username: true,
      displayName: true,
      avatarUrl: true,
      bio: true,
      city: true,
      createdAt: true,
      _count: { select: { coffeeEntries: true, followers: true, following: true } },
    },
  });

  if (!user) return res.status(404).json({ error: "User not found" });
  return res.json(user);
});

// POST /api/users/:id/follow
userRouter.post("/:id/follow", async (_req, res) => {
  // TODO: follow/unfollow logic
  return res.status(501).json({ error: "Not implemented yet" });
});
