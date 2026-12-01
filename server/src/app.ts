// The Express app. It is exported (not started) so Vercel can run it.
import "dotenv/config";
import cors from "cors";
import express from "express";
import omikujiRoutes from "./routes/omikuji";
import rankingRoutes from "./routes/ranking";

const app = express();

// CLIENT_URL = the frontend URL allowed to call this API. Not set = allow all.
app.use(cors({ origin: process.env.CLIENT_URL || "*" }));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Uranai Daily API" });
});

app.use("/api/ranking", rankingRoutes);
app.use("/api/omikuji", omikujiRoutes);

// Any other URL
app.use((req, res) => {
  res.status(404).json({ message: "ページが見つかりません。" });
});

export default app;
