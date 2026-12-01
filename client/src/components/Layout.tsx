// The frame around every page: title, menu, page content (<Outlet />), footer.
import { Link, NavLink, Outlet } from "react-router";

const LINKS = [
  { to: "/", label: "ランキング" },
  { to: "/my-sign", label: "わたしの星座" },
  { to: "/omikuji", label: "おみくじ" },
];

export default function Layout() {
  return (
    <div className="min-h-screen bg-mist">
      <div className="mx-auto max-w-3xl px-4 pb-12 sm:px-6">
        <header className="pb-6 pt-6 sm:pt-10">
          <Link to="/" className="font-display text-2xl font-bold tracking-wide text-heading sm:text-[28px]">
            占いデイリー
          </Link>
          <nav className="mt-5">
            <ul className="grid grid-cols-3 gap-1 rounded-full border border-blush bg-white p-1 sm:inline-grid sm:min-w-[26rem]">
              {LINKS.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    end
                    className={({ isActive }) =>
                      "block rounded-full px-2 py-2 text-center text-[13px] font-medium sm:text-sm " +
                      (isActive ? "bg-primary text-white" : "text-ink hover:bg-mist")
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        </header>

        <main>
          <Outlet />
        </main>

        <footer className="mt-14 border-t border-blush pt-6 text-center text-xs leading-6 text-ink-muted">
          <p>結果は日本時間で毎日0時に更新されます。</p>
          <p>占いはエンターテインメントとしてお楽しみください。</p>
          <p className="mt-2">© 2026 占いデイリー</p>
        </footer>
      </div>
    </div>
  );
}
