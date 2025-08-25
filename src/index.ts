import express, { Request, Response } from "express";
import { createRouter } from "./route";

const app = express();
const PORT = process.env.PORT || 5000;

// Parse JSON bodies
app.use(express.json());

// Mount API routes
app.use("/api", createRouter());

// Root endpoint for testing
app.get("/", (_req: Request, res: Response) => {
  res.send("Leaderboard API is running!");
});

app.listen(PORT, () => {
  console.log(`Leaderboard API running at http://localhost:${PORT}/api`);
});
