import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { authRouter } from "./routes/auth";
import { coffeeRouter } from "./routes/coffee";
import { rankingRouter } from "./routes/ranking";
import { userRouter } from "./routes/user";
import { feedRouter } from "./routes/feed";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get("/health", (_req, res) => {
  res.json({ status: "ok", name: "Cupio API", version: "0.1.0" });
});

// Routes
app.use("/api/auth", authRouter);
app.use("/api/coffee", coffeeRouter);
app.use("/api/rankings", rankingRouter);
app.use("/api/users", userRouter);
app.use("/api/feed", feedRouter);

// Start server
app.listen(PORT, () => {
  console.log(`☕ Cupio API running on http://localhost:${PORT}`);
});

export default app;
