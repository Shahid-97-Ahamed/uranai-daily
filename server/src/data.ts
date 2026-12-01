// All fixed data for the app: zodiac signs, lucky colors/items, messages, omikuji results.

export type Sign = {
  id: string;
  name: string; // Japanese name
  symbol: string;
  start: string; // first day, "MM-DD"
  end: string; // last day, "MM-DD"
};

// Sorted by start date (January -> December).
export const SIGNS: Sign[] = [
  { id: "aquarius", name: "みずがめ座", symbol: "♒", start: "01-20", end: "02-18" },
  { id: "pisces", name: "うお座", symbol: "♓", start: "02-19", end: "03-20" },
  { id: "aries", name: "おひつじ座", symbol: "♈", start: "03-21", end: "04-19" },
  { id: "taurus", name: "おうし座", symbol: "♉", start: "04-20", end: "05-20" },
  { id: "gemini", name: "ふたご座", symbol: "♊", start: "05-21", end: "06-21" },
  { id: "cancer", name: "かに座", symbol: "♋", start: "06-22", end: "07-22" },
  { id: "leo", name: "しし座", symbol: "♌", start: "07-23", end: "08-22" },
  { id: "virgo", name: "おとめ座", symbol: "♍", start: "08-23", end: "09-22" },
  { id: "libra", name: "てんびん座", symbol: "♎", start: "09-23", end: "10-23" },
  { id: "scorpio", name: "さそり座", symbol: "♏", start: "10-24", end: "11-22" },
  { id: "sagittarius", name: "いて座", symbol: "♐", start: "11-23", end: "12-21" },
  { id: "capricorn", name: "やぎ座", symbol: "♑", start: "12-22", end: "01-19" },
];

export const LUCKY_COLORS = ["赤", "青", "黄色", "緑", "ピンク", "白", "黒", "オレンジ", "紫", "金色"];

export const LUCKY_ITEMS = [
  "おにぎり",
  "折りたたみ傘",
  "ハンカチ",
  "缶コーヒー",
  "手帳",
  "イヤホン",
  "お守り",
  "抹茶ラテ",
  "文庫本",
  "スニーカー",
  "ハンドクリーム",
  "Suicaカード",
];

// Messages by rank: 1位, 2-4位, 5-8位, 9-11位, 12位
export const MESSAGES = {
  top: "最高の一日！何をしてもうまくいきそう。",
  good: ["人間関係が好調。笑顔が幸運を呼ぶ。", "仕事がはかどる日。早めに取りかかろう。", "うれしいニュースが届きそう。"],
  normal: [
    "マイペースが吉。無理せずいこう。",
    "小さな発見がある日。周りをよく見て。",
    "いつもと違う道を歩くと良いことが。",
    "新しいことを始めるのに良い日。",
  ],
  low: ["うっかりミスに注意。確認を忘れずに。", "疲れがたまりやすい日。早めに休もう。", "話をよく聞くとトラブルを防げそう。"],
  bottom: "ちょっと残念な日…でもラッキーアイテムで運気アップ！",
};

export type Fortune = {
  id: string;
  kanji: string;
  reading: string;
  message: string;
};

// From best to worst.
export const FORTUNES: Fortune[] = [
  { id: "daikichi", kanji: "大吉", reading: "だいきち", message: "願いが叶う最高の運勢です。" },
  { id: "chukichi", kanji: "中吉", reading: "ちゅうきち", message: "努力が実を結ぶでしょう。" },
  { id: "shokichi", kanji: "小吉", reading: "しょうきち", message: "小さな幸せを大切に。" },
  { id: "kichi", kanji: "吉", reading: "きち", message: "穏やかで良い一日になりそう。" },
  { id: "suekichi", kanji: "末吉", reading: "すえきち", message: "今は準備の時。後から運が開けます。" },
  { id: "kyo", kanji: "凶", reading: "きょう", message: "慎重に。でも明日はきっと良くなる！" },
];
