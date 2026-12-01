// Small helpers for showing dates and colors the Japanese way.

const WEEKDAYS = ["日", "月", "火", "水", "木", "金", "土"];

// "2026-12-01" -> "2026年12月1日(火)"
export function formatDate(date: string): string {
  const [year, month, day] = date.split("-").map(Number);
  const weekday = WEEKDAYS[new Date(year, month - 1, day).getDay()];
  return `${year}年${month}月${day}日(${weekday})`;
}

// "03-21" -> "3月21日"
function formatMonthDay(monthDay: string): string {
  const [month, day] = monthDay.split("-").map(Number);
  return `${month}月${day}日`;
}

// { start: "03-21", end: "04-19" } -> "3月21日〜4月19日"
export function formatRange(start: string, end: string): string {
  return `${formatMonthDay(start)}〜${formatMonthDay(end)}`;
}

// Today in Japan as "YYYY-MM-DD" (used as the max date for the birthday input)
export function todayInJapan(): string {
  return new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" });
}

// Color dot for each lucky color
export const COLOR_DOTS: Record<string, string> = {
  赤: "#dc2626",
  青: "#2563eb",
  黄色: "#eab308",
  緑: "#16a34a",
  ピンク: "#ec4899",
  白: "#ffffff",
  黒: "#1f2937",
  オレンジ: "#f97316",
  紫: "#9333ea",
  金色: "#ca8a04",
};
