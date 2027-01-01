import Link from "next/link";

export default function Footer() {
  const groups = [
    {
      label: "Patient flow",
      links: [
        { name: "Voice intake", href: "/intake" },
        { name: "Live queue", href: "/dashboard" },
      ],
    },
    {
      label: "Staff tools",
      links: [
        { name: "Staff login", href: "/login" },
        { name: "Counter settings", href: "/dashboard" },
      ],
    },
  ];

  return (
    <footer className="border-t border-border bg-surface py-10 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2.5">
              <span
                className="flex h-6 w-6 items-center justify-center rounded-sm border border-border bg-base text-ink shrink-0"
                aria-hidden="true"
              >
                <svg
                  className="h-3 w-3"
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
            </div>
            <p className="text-xs sm:text-[13px] text-muted leading-relaxed max-w-xs">
              A voice-assisted registration and queue prototype for government
              and district hospital OPDs.
            </p>
          </div>

          {groups.map((group) => (
            <div key={group.label} className="flex flex-col gap-2.5">
              <h3 className="font-mono text-[10px] tracking-[0.12em] uppercase text-muted">
                {group.label}
              </h3>
              <ul className="flex flex-col gap-2">
                {group.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-xs sm:text-[13px] text-ink/80 hover:text-ink transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="flex flex-col gap-2.5">
            <h3 className="font-mono text-[10px] tracking-[0.12em] uppercase text-muted">
              Project context
            </h3>
            <ul className="flex flex-col gap-2 text-xs sm:text-[13px] text-ink/80">
              <li className="tabular-nums">TBI-GEU · Week 2</li>
              <li>Frontend Foundations</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
