import Link from "next/link";

export default function Hero() {
  return (
    <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="max-w-7xl mx-auto">
        <div className="lg:grid lg:grid-cols-2 lg:items-center lg:gap-12">
          <div className="space-y-4 lg:pr-10">
            <span className="inline-flex items-center rounded bg-accent/10 px-2 py-1 text-[10px] font-semibold text-accent uppercase tracking-wider">
              Voice-enabled
            </span>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-ink tracking-tight leading-tight">
              Streamline OPD Patient Intake
            </h1>
            <p className="text-sm text-muted leading-relaxed">
              Convert spoken patient details into verified OPD registration
              forms and live queue tokens.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <Link
                href="/intake"
                className="flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-surface bg-accent rounded hover:bg-accent/90 transition-colors"
              >
                Start Voice Intake
              </Link>
              <Link
                href="/dashboard"
                className="flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-ink border border-border rounded hover:bg-base transition-colors"
              >
                View Queue
              </Link>
            </div>
            <div className="mt-6 flex items-center gap-2 px-3 py-2.5 rounded-lg border border-border bg-surface">
              <span className="text-[10px] font-mono tabular-nums text-muted">
                Active:
              </span>
              <span className="text-sm font-bold tabular-nums text-ink">
                247
              </span>
              <span className="px-1 text-[10px] text-muted">
                ·
              </span>
              <span className="text-[10px] font-mono tabular-nums text-muted">
                Avg wait:
              </span>
              <span className="text-sm font-bold tabular-nums text-ink">
                6m
              </span>
            </div>
          </div>
          <div className="hidden lg:block flex justify-center">
            <div className="relative h-64 w-full max-w-md rounded-xl border border-border bg-surface p-4 shadow-sm">
              <div className="flex flex-col items-center gap-3 p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"
                    />
                  </svg>
                </div>
                <div className="text-center">
                  <span className="text-sm font-bold tabular-nums text-ink block">
                    247
                  </span>
                  <span className="text-[10px] text-muted">Daily tokens</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
