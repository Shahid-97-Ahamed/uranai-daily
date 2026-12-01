// "/my-sign" : enter a birthday -> your sign and today's result
import { useState, type FormEvent } from "react";
import { getMySign, type RankingEntry } from "../api";
import { COLOR_DOTS, formatRange, todayInJapan } from "../utils";

export default function MySign() {
  // The birthday is remembered, so the user doesn't have to type it every day
  const [birthday, setBirthday] = useState(localStorage.getItem("birthday") || "");
  const [entry, setEntry] = useState<RankingEntry | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const data = await getMySign(birthday);
      setEntry(data.entry);
      localStorage.setItem("birthday", birthday);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="max-w-xl">
      <h1 className="font-display text-[26px] font-bold text-heading sm:text-3xl">わたしの星座</h1>
      <p className="mb-6 mt-2 text-sm text-ink-muted">
        誕生日を入力すると、あなたの星座と今日の運勢がわかります。
      </p>

      <form onSubmit={handleSubmit} className="rounded-[1.25rem] border border-blush/70 bg-white p-5 sm:p-6">
        <label htmlFor="birthday" className="text-sm font-medium text-heading">
          誕生日
        </label>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <input
            id="birthday"
            type="date"
            required
            min="1900-01-01"
            max={todayInJapan()}
            value={birthday}
            onChange={(e) => setBirthday(e.target.value)}
            className="input h-12 w-full flex-1 border-blush text-base"
          />
          <button className="btn btn-primary h-12 px-8 text-base" disabled={loading}>
            占う
          </button>
        </div>
      </form>

      {error && <p className="mt-6 rounded-xl bg-white p-4 text-center text-red-700">{error}</p>}

      {entry && (
        <article className="mt-6 overflow-hidden rounded-[1.25rem] border border-blush/70 bg-white">
          {/* Your sign */}
          <div className="flex flex-col items-center bg-mist/60 px-6 py-8 text-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-mist text-4xl text-beni">
              {entry.sign.symbol}&#xFE0E;
            </span>
            <p className="mt-4 text-sm text-ink-muted">あなたは</p>
            <h2 className="font-display text-3xl font-bold text-heading">{entry.sign.name}</h2>
            <p className="mt-1 text-sm text-ink-muted">{formatRange(entry.sign.start, entry.sign.end)}生まれ</p>
          </div>

          {/* Today's result */}
          <div className="px-6 py-6">
            <div className="flex items-baseline justify-between">
              <h3 className="text-sm font-medium text-heading">今日の運勢</h3>
              <p className="text-sm text-ink-muted">
                <span className="font-display text-3xl font-bold text-beni">{entry.rank}位</span> / 12
              </p>
            </div>
            <p className="mt-3 text-[15px] leading-7">{entry.message}</p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 border-t border-blush/60 pt-3 text-[13px]">
              <p className="flex items-center gap-2">
                <span className="text-ink-muted">ラッキーカラー</span>
                <span
                  className="h-3 w-3 rounded-full ring-1 ring-black/10"
                  style={{ backgroundColor: COLOR_DOTS[entry.luckyColor] }}
                />
                <span className="font-medium">{entry.luckyColor}</span>
              </p>
              <p className="flex items-center gap-2">
                <span className="text-ink-muted">ラッキーアイテム</span>
                <span className="font-medium">{entry.luckyItem}</span>
              </p>
            </div>
          </div>
        </article>
      )}
    </section>
  );
}
