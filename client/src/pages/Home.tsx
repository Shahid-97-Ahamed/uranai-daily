// "/" : today's 12-sign ranking
import { useEffect, useState } from "react";
import { getRanking, type RankingEntry } from "../api";
import RankingCard from "../components/RankingCard";
import { formatDate } from "../utils";

export default function Home() {
  const [date, setDate] = useState("");
  const [ranking, setRanking] = useState<RankingEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load the ranking once when the page opens
  useEffect(() => {
    getRanking()
      .then((data) => {
        setDate(data.date);
        setRanking(data.ranking);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section>
      <h1 className="font-display text-[26px] font-bold text-heading sm:text-3xl">今日の12星座ランキング</h1>
      <p className="mb-6 mt-2 text-sm text-ink-muted">
        {date && formatDate(date)}　毎朝チェックして、一日のヒントに。
      </p>

      {loading && <p className="py-10 text-center text-ink-muted">読み込み中…</p>}
      {error && <p className="rounded-xl bg-white p-4 text-center text-red-700">{error}</p>}

      {/* 1st to 3rd */}
      <ol className="grid gap-3 md:grid-cols-3">
        {ranking.slice(0, 3).map((entry) => (
          <RankingCard key={entry.sign.id} entry={entry} big />
        ))}
      </ol>

      {/* 4th to 12th */}
      {ranking.length > 0 && (
        <ol className="mt-4 divide-y divide-blush/60 rounded-[1.25rem] border border-blush/70 bg-white">
          {ranking.slice(3).map((entry) => (
            <RankingCard key={entry.sign.id} entry={entry} />
          ))}
        </ol>
      )}
    </section>
  );
}
