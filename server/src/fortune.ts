// The fortune-telling logic. No database is used here.
import { FORTUNES, LUCKY_COLORS, LUCKY_ITEMS, MESSAGES, SIGNS, type Fortune, type Sign } from "./data";

// Today's date in Japan as "YYYY-MM-DD" (the server may be in another country).
export function todayInJapan(): string {
  return new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" });
}

// Birthday "YYYY-MM-DD" -> zodiac sign.
// We compare "MM-DD" strings: "03-21" >= "03-21" means Aries has started.
export function getSign(birthday: string): Sign {
  const monthDay = birthday.slice(5); // "1998-04-05" -> "04-05"
  let result = SIGNS[SIGNS.length - 1]; // Jan 1-19 is Capricorn
  for (const sign of SIGNS) {
    if (monthDay >= sign.start) {
      result = sign;
    }
  }
  return result;
}

// A simple random number generator that always gives the same numbers for the same seed.
// (Math.random() gives different numbers every time, so it can't be used for a daily ranking.)
function createRandom(seed: number) {
  return function () {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280; // 0 <= number < 1
  };
}

function getMessage(rank: number, index: number): string {
  if (rank === 1) return MESSAGES.top;
  if (rank <= 4) return MESSAGES.good[index % MESSAGES.good.length];
  if (rank <= 8) return MESSAGES.normal[index % MESSAGES.normal.length];
  if (rank <= 11) return MESSAGES.low[index % MESSAGES.low.length];
  return MESSAGES.bottom;
}

export type RankingEntry = {
  rank: number;
  sign: Sign;
  message: string;
  luckyColor: string;
  luckyItem: string;
};

// The ranking for a date. Same date -> same ranking for everyone.
export function getRanking(date: string): RankingEntry[] {
  // "2026-12-01" -> 20261201, used as the seed
  const random = createRandom(Number(date.replaceAll("-", "")));

  // Give every sign a random score, then sort from high to low.
  const scored = SIGNS.map((sign) => ({ sign, score: random() }));
  scored.sort((a, b) => b.score - a.score);

  return scored.map((item, index) => ({
    rank: index + 1,
    sign: item.sign,
    message: getMessage(index + 1, Math.floor(random() * 10)),
    luckyColor: LUCKY_COLORS[Math.floor(random() * LUCKY_COLORS.length)],
    luckyItem: LUCKY_ITEMS[Math.floor(random() * LUCKY_ITEMS.length)],
  }));
}

// Draw omikuji. Chances: 大吉 10%, 中吉 20%, 小吉 25%, 吉 25%, 末吉 15%, 凶 5%
export function drawFortune(): Fortune {
  const number = Math.random() * 100;
  if (number < 10) return FORTUNES[0];
  if (number < 30) return FORTUNES[1];
  if (number < 55) return FORTUNES[2];
  if (number < 80) return FORTUNES[3];
  if (number < 95) return FORTUNES[4];
  return FORTUNES[5];
}

export function findFortune(id: string): Fortune | undefined {
  return FORTUNES.find((fortune) => fortune.id === id);
}
