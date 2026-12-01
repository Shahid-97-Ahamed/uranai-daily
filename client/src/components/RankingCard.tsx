// Shows one sign's result. Ranks 1-3 use the "big" card style.
import type { RankingEntry } from "../api";
import { COLOR_DOTS, formatRange } from "../utils";

// Gold, silver and bronze for 1st, 2nd and 3rd
const MEDALS: Record<number, string> = {
  1: "bg-amber-100 text-amber-800",
  2: "bg-slate-100 text-slate-700",
  3: "bg-orange-100 text-orange-800",
};

const BORDERS: Record<number, string> = {
  1: "border-amber-300",
  2: "border-slate-300",
  3: "border-orange-200",
};

type Props = {
  entry: RankingEntry;
  big?: boolean;
};

export default function RankingCard({ entry, big = false }: Props) {
  const lucky = (
    <dl className="flex flex-wrap gap-x-5 gap-y-1.5 text-[13px]">
      <div className="flex items-center gap-2">
        <dt className="text-ink-muted">ラッキーカラー</dt>
        <dd className="flex items-center gap-1.5 font-medium">
          <span
            className="h-3 w-3 rounded-full ring-1 ring-black/10"
            style={{ backgroundColor: COLOR_DOTS[entry.luckyColor] }}
          />
          {entry.luckyColor}
        </dd>
      </div>
      <div className="flex items-center gap-2">
        <dt className="text-ink-muted">ラッキーアイテム</dt>
        <dd className="font-medium">{entry.luckyItem}</dd>
      </div>
    </dl>
  );

  // Ranks 1-3: a full card
  if (big) {
    return (
      <li className={"rounded-[1.25rem] border bg-white p-5 " + BORDERS[entry.rank]}>
        <div className="flex items-center gap-3">
          <span
            className={"flex h-12 w-12 items-center justify-center rounded-full font-display text-lg font-bold " + MEDALS[entry.rank]}
          >
            {entry.rank}位
          </span>
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-mist text-xl text-beni">
            {entry.sign.symbol}&#xFE0E;
          </span>
        </div>
        <h3 className="mt-3 font-display text-lg font-bold text-heading">{entry.sign.name}</h3>
        <p className="text-xs text-ink-muted">{formatRange(entry.sign.start, entry.sign.end)}</p>
        <p className="mt-3 text-[15px] leading-7">{entry.message}</p>
        <div className="mt-4 border-t border-blush/60 pt-3">{lucky}</div>
      </li>
    );
  }

  // Ranks 4-12: a row in the list
  return (
    <li className="flex gap-3 px-4 py-4 sm:px-5">
      <span className="w-10 shrink-0 pt-1.5 text-center font-display font-bold text-ink-muted">{entry.rank}位</span>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-mist text-lg text-beni">
        {entry.sign.symbol}&#xFE0E;
      </span>
      <div className="flex-1">
        <h3 className="font-display font-bold text-heading">
          {entry.sign.name}
          <span className="ml-2 font-sans text-xs font-normal text-ink-muted">
            {formatRange(entry.sign.start, entry.sign.end)}
          </span>
        </h3>
        <p className="mt-1 text-sm leading-6">{entry.message}</p>
        <div className="mt-2">{lucky}</div>
      </div>
    </li>
  );
}
