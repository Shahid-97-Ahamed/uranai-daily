import { Router } from "express";
import { getRanking, getSign, todayInJapan } from "../fortune";

const router = Router();

// GET /api/ranking -> today's ranking
router.get("/", (req, res) => {
  const date = todayInJapan();
  res.json({ date, ranking: getRanking(date) });
});

// GET /api/ranking/sign?birthday=1998-04-05 -> your sign and today's result
router.get("/sign", (req, res) => {
  const birthday = req.query.birthday;

  // Check the input: must be "YYYY-MM-DD" and a real date
  if (typeof birthday !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(birthday)) {
    res.status(400).json({ message: "誕生日を YYYY-MM-DD の形で送ってください。" });
    return;
  }
  const check = new Date(birthday + "T00:00:00Z");
  if (isNaN(check.getTime()) || check.toISOString().slice(0, 10) !== birthday) {
    res.status(400).json({ message: "存在しない日付です。" });
    return;
  }

  const sign = getSign(birthday);
  const date = todayInJapan();
  const entry = getRanking(date).find((item) => item.sign.id === sign.id);
  res.json({ date, entry });
});

export default router;
