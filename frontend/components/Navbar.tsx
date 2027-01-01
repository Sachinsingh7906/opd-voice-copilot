import Link from "next/link";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Voice Intake", href: "/intake" },
  { name: "Live Queue", href: "/dashboard" },
  { name: "Staff Login", href: "/login" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-surface pt-[env(safe-area-inset-top)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex h-14 items-center justify-between gap-3">
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 whitespace-nowrap"
          >
            <span
              className="flex h-7 w-7 items-center justify-center rounded-sm border border-border bg-base text-ink"
              aria-hidden="true"
            >
              <svg
                className="h-3.5 w-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.75}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 5v14M5 12h14"
                />
              </svg>
            </span>
            <span className="text-sm font-semibold text-ink tracking-tight">
              OPD Voice Copilot
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-1"
          >
            {navLinks.map((link) => {
              const isActive = link.href === "/";
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={
                    isActive
                      ? "rounded-sm bg-base border border-border/70 px-3 py-1.5 text-[13px] font-medium text-ink whitespace-nowrap transition-colors"
                      : "rounded-sm px-3 py-1.5 text-[13px] text-muted hover:text-ink hover:bg-base/70 whitespace-nowrap transition-colors"
                  }
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          <span className="inline-flex items-center gap-1.5 rounded-sm border border-border bg-base px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] uppercase text-muted shrink-0 whitespace-nowrap">
            <span
              className="h-1.5 w-1.5 rounded-full bg-muted/70"
              aria-hidden="true"
            />
            PROTOTYPE
          </span>
        </div>

        <nav
          aria-label="Mobile"
          className="flex md:hidden items-center gap-1 pb-2.5 pt-0.5 overflow-x-auto"
        >
          {navLinks.map((link) => {
            const isActive = link.href === "/";
            return (
              <Link
                key={link.name}
                href={link.href}
                className={
                  isActive
                    ? "rounded-sm bg-base border border-border/70 px-3 py-1.5 text-[13px] font-medium text-ink whitespace-nowrap shrink-0"
                    : "rounded-sm px-2.5 py-1.5 text-[13px] text-muted hover:text-ink whitespace-nowrap shrink-0"
                }
              >
                {link.name}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
