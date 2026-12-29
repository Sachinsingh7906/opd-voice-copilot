import Link from "next/link";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Dashboard", href: "/dashboard" },
  { name: "Intake", href: "/intake" },
  { name: "Login", href: "/login" },
];

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-20 border-b border-border bg-surface/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-14 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-accent text-surface font-bold text-[10px] uppercase tracking-wider">
              O
            </div>
            <div className="flex flex-col leading-tight">
              <Link
                href="/"
                className="text-sm font-semibold text-ink tracking-tight"
              >
                OPD Voice Copilot
              </Link>
              <span className="text-[10px] text-muted uppercase tracking-wider">
                District OPD
              </span>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm text-muted hover:text-accent transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-2 md:hidden">
            <button
              className="p-2 rounded border border-border text-ink hover:bg-base"
              aria-label="Open menu"
            >
              <span className="sr-only">Open main menu</span>
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
