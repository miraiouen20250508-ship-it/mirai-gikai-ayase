import Link from "next/link";
import { SITE_NAME } from "@/config/site";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="brand" aria-label={`${SITE_NAME} トップへ`}>
          {/* 独自ロゴ（市の花バラと田園を模した簡易マーク）。チームみらいのロゴは使わない */}
          <svg
            width="36"
            height="36"
            viewBox="0 0 48 48"
            role="img"
            aria-label="バラの花と田園のマーク"
            className="brand-mark"
          >
            <path d="M6 38 Q15 33 24 38 Q33 43 42 38 L42 43 Q33 48 24 43 Q15 38 6 43 Z" fill="var(--accent)" />
            <circle cx="24" cy="19" r="10" fill="var(--primary)" />
            <circle cx="24" cy="19" r="6" fill="#c04a6d" />
            <circle cx="24" cy="19" r="2.5" fill="#f3c6d3" />
            <path d="M24 29 L24 38" stroke="var(--accent)" strokeWidth="3" />
          </svg>
          <span>{SITE_NAME}</span>
        </Link>
        <nav aria-label="サイト内案内">
          <ul className="nav-list">
            <li>
              <Link href="/#sessions">会議ごとの議案・質問</Link>
            </li>
            <li>
              <Link href="/#members">議員名簿</Link>
            </li>
            <li>
              <Link href="/about">このサイトについて</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
