import { Link } from "react-router";

export default function NotFound() {
  return (
    <div className="rounded-[1.25rem] border border-blush/70 bg-white px-6 py-14 text-center">
      <p className="font-display text-5xl font-bold text-beni">404</p>
      <h1 className="mt-3 font-display text-xl font-bold text-heading">ページが見つかりません</h1>
      <Link to="/" className="btn btn-primary mt-6">
        ランキングへ戻る
      </Link>
    </div>
  );
}
