// "/omikuji" : draw once a day. The result is shown on a vertical paper slip.
import { useEffect, useState } from "react";
import { drawOmikuji, getTodayOmikuji, type Fortune } from "../api";

const ALL_FORTUNES = ["大吉", "中吉", "小吉", "吉", "末吉", "凶"];

export default function Omikuji() {
  const [fortune, setFortune] = useState<Fortune | null>(null);
  const [loading, setLoading] = useState(true);
  const [drawing, setDrawing] = useState(false);
  const [error, setError] = useState("");

  // When the page opens: did I already draw today?
  useEffect(() => {
    getTodayOmikuji()
      .then((data) => setFortune(data.fortune))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function handleDraw() {
    setDrawing(true);
    setError("");
    try {
      const data = await drawOmikuji();
      // Wait a moment so the box shake can be seen
      await new Promise((resolve) => setTimeout(resolve, 700));
      setFortune(data.fortune);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setDrawing(false);
    }
  }

  const shareText = fortune ? `今日のおみくじは「${fortune.kanji}」でした！ #占いデイリー` : "";
  const shareUrl = window.location.origin;

  return (
    <section>
      <h1 className="font-display text-[26px] font-bold text-heading sm:text-3xl">今日のおみくじ</h1>
      <p className="mb-6 mt-2 text-sm text-ink-muted">
        おみくじは1日1回。日本時間の0時に新しく引けるようになります。
      </p>

      {loading && <p className="py-10 text-center text-ink-muted">読み込み中…</p>}
      {error && <p className="mb-4 rounded-xl bg-white p-4 text-center text-red-700">{error}</p>}

      {/* Before drawing: the omikuji box and the button */}
      {!loading && !fortune && (
        <div className="flex flex-col items-center rounded-[1.25rem] border border-blush/70 bg-white px-6 py-10">
          <div
            className={
              "flex h-40 w-24 items-center justify-center rounded-2xl border-2 border-beni-deep/80 bg-mist " +
              (drawing ? "box-shake" : "")
            }
          >
            <span className="tategaki font-display text-2xl font-bold tracking-[0.3em] text-beni-deep">御神籤</span>
          </div>
          <button onClick={handleDraw} disabled={drawing} className="btn btn-primary btn-lg mt-8 min-w-56 text-base">
            {drawing ? "引いています…" : "おみくじを引く"}
          </button>
        </div>
      )}

      {/* After drawing: the result */}
      {fortune && (
        <article className="rounded-[1.25rem] border border-blush/70 bg-white p-6 sm:p-8">
          <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-start">
            {/* Paper slip */}
            <div className="slip-reveal relative flex h-72 w-32 shrink-0 justify-center rounded-md border border-blush bg-[#fffdfb] py-6 shadow-[0_6px_18px_rgba(131,24,67,0.10)]">
              <div className="absolute inset-x-0 top-0 h-2 rounded-t-md bg-beni" />
              <div className="tategaki flex items-center gap-3">
                <span className="text-xs tracking-[0.4em] text-ink-muted">今日の運勢</span>
                <span className="font-display text-6xl font-bold text-beni-deep">{fortune.kanji}</span>
              </div>
            </div>

            {/* Details */}
            <div className="w-full text-center sm:text-left">
              <p className="text-sm text-ink-muted">{fortune.reading}</p>
              <p className="mt-2 text-[15px] leading-7">{fortune.message}</p>

              {/* All fortune levels, with mine highlighted */}
              <ol className="mt-5 flex flex-wrap justify-center gap-1.5 sm:justify-start">
                {ALL_FORTUNES.map((kanji) => (
                  <li
                    key={kanji}
                    className={
                      "rounded-full px-2.5 py-1 font-display text-sm " +
                      (kanji === fortune.kanji ? "bg-primary font-bold text-white" : "bg-mist text-ink-muted")
                    }
                  >
                    {kanji}
                  </li>
                ))}
              </ol>

              <div className="mt-5 rounded-xl bg-mist/70 px-4 py-3 text-sm leading-6">
                <p className="font-medium text-heading">本日は引き済みです</p>
                <p className="text-ink-muted">次は明日の0時から引けます。</p>
              </div>

              {/* Share */}
              <p className="mt-5 text-xs text-ink-muted">結果をシェア</p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <a
                  className="btn h-11 border-ink/80 bg-white"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`}
                >
                  Xでポスト
                </a>
                <a
                  className="btn h-11 border-[#06C755] bg-white"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={`https://social-plugins.line.me/lineit/share?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`}
                >
                  LINEで送る
                </a>
              </div>
            </div>
          </div>
        </article>
      )}
    </section>
  );
}
