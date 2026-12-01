// The visitor is identified by an anonymous ID (UUID).
// The frontend saves it in localStorage and sends it in the "X-Visitor-Id" header.
import { randomUUID } from "node:crypto";
import { Router } from "express";
import { pool } from "../db";
import { drawFortune, findFortune, todayInJapan } from "../fortune";

const router = Router();

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// GET /api/omikuji -> today's result for this visitor, or null
router.get("/", async (req, res) => {
  const visitorId = req.header("X-Visitor-Id");
  if (!visitorId || !UUID_PATTERN.test(visitorId)) {
    res.json({ fortune: null });
    return;
  }

  try {
    const result = await pool.query(
      "SELECT result FROM omikuji_draws WHERE visitor_id = $1 AND draw_date = $2",
      [visitorId, todayInJapan()],
    );
    const fortune = result.rows.length > 0 ? findFortune(result.rows[0].result) : null;
    res.json({ fortune });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "サーバーエラーが発生しました。" });
  }
});

// POST /api/omikuji -> draw once a day
router.post("/", async (req, res) => {
  const header = req.header("X-Visitor-Id");
  // First-time visitors get a new ID
  const visitorId = header && UUID_PATTERN.test(header) ? header : randomUUID();
  const today = todayInJapan();
  const fortune = drawFortune();

  try {
    // UNIQUE (visitor_id, draw_date) in the table: a second draw today inserts nothing.
    const inserted = await pool.query(
      `INSERT INTO omikuji_draws (visitor_id, draw_date, result)
       VALUES ($1, $2, $3)
       ON CONFLICT (visitor_id, draw_date) DO NOTHING`,
      [visitorId, today, fortune.id],
    );

    if (inserted.rowCount === 1) {
      res.status(201).json({ visitorId, fortune, alreadyDrawn: false });
      return;
    }

    // Already drew today: send back the first result
    const existing = await pool.query(
      "SELECT result FROM omikuji_draws WHERE visitor_id = $1 AND draw_date = $2",
      [visitorId, today],
    );
    res.json({ visitorId, fortune: findFortune(existing.rows[0].result), alreadyDrawn: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "サーバーエラーが発生しました。" });
  }
});

export default router;
