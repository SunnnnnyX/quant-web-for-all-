import Link from "next/link";

const links = [
  { href: "/", label: "首页" },
  { href: "/jobs", label: "求职路线" },
  { href: "/knowledge", label: "知识储备" },
  { href: "/interviews", label: "面试经验" },
  { href: "/upload", label: "上传分享" },
];

export function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="brand">
          <Link href="/" className="brand-title">
            Quant Hub
          </Link>
          <span className="brand-subtitle">求职 · 学习 · 面经 · 上传共建</span>
        </div>

        <nav className="nav-links">
          {links.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="button-row">
          <Link href="/upload" className="button">
            上传内容
          </Link>
          <a
            className="button-dark"
            href="https://vercel.com/new"
            target="_blank"
            rel="noreferrer"
          >
            直接部署
          </a>
        </div>
      </div>
    </header>
  );
}
