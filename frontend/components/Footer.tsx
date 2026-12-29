export default function Footer() {
  const year = 2026;

  const groups = [
    {
      label: "Product",
      links: [
        { name: "Home", href: "/" },
        { name: "Dashboard", href: "/dashboard" },
        { name: "Intake", href: "/intake" },
      ],
    },
    {
      label: "Resources",
      links: [
        { name: "Voice Intake", href: "/intake" },
        { name: "Queue", href: "/dashboard" },
        { name: "Login", href: "/login" },
      ],
    },
    {
      label: "Legal",
      links: [
        { name: "Privacy", href: "#" },
        { name: "Terms", href: "#" },
        { name: "Accessibility", href: "#" },
      ],
    },
  ];

  return (
    <footer className="border-t border-border bg-surface pt-10 pb-16 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded bg-accent text-surface font-bold text-[10px] uppercase tracking-wider">
                O
              </div>
              <span className="text-sm font-semibold text-ink tracking-tight">
                OPD Voice Copilot
              </span>
            </div>
            <p className="text-sm text-muted leading-relaxed max-w-xs">
              Voice-assisted OPD patient intake &amp; queue copilot. Frontend
              skeleton for district hospital OPD.
            </p>
          </div>
          {groups.map((group) => (
            <div key={group.label} className="flex flex-col gap-2">
              <h3 className="text-[10px] font-semibold text-muted uppercase tracking-wider">
                {group.label}
              </h3>
              <ul className="flex flex-col gap-2">
                {group.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-sm text-muted hover:text-accent transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-border pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-sm text-muted">
            &copy; {year} OPD Voice Copilot. All rights reserved.
          </p>
          <p className="text-xs text-muted">
            Frontend UI skeleton — no backend APIs or auth persistence.
          </p>
        </div>
      </div>
    </footer>
  );
}
