// Types and all calls to the backend.

export type Sign = {
  id: string;
  name: string;
  symbol: string;
  start: string; // "MM-DD"
  end: string; // "MM-DD"
};

export type RankingEntry = {
  rank: number;
  sign: Sign;
  message: string;
  luckyColor: string;
  luckyItem: string;
};

export type Fortune = {
  id: string;
  kanji: string;
  reading: string;
  message: string;
};

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

// The anonymous visitor ID is kept in localStorage
function getHeaders() {
  const visitorId = localStorage.getItem("visitorId");
  return visitorId ? { "X-Visitor-Id": visitorId } : undefined;
}

// fetch + JSON + throw an error with the server's message if something went wrong
async function request(path: string, method = "GET") {
  const res = await fetch(API_URL + path, { method, headers: getHeaders() });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || "エラーが発生しました。");
  }
  return data;
}

export async function getRanking(): Promise<{ date: string; ranking: RankingEntry[] }> {
  return request("/api/ranking");
}

export async function getMySign(birthday: string): Promise<{ date: string; entry: RankingEntry }> {
  return request("/api/ranking/sign?birthday=" + birthday);
}

export async function getTodayOmikuji(): Promise<{ fortune: Fortune | null }> {
  return request("/api/omikuji");
}

export async function drawOmikuji(): Promise<{ visitorId: string; fortune: Fortune; alreadyDrawn: boolean }> {
  const data = await request("/api/omikuji", "POST");
  localStorage.setItem("visitorId", data.visitorId);
  return data;
}
