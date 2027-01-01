import Link from "next/link";

const departmentCounters = [
  { name: "General Medicine", count: 10 },
  { name: "Pediatrics", count: 6 },
  { name: "Orthopedics", count: 5 },
  { name: "ENT", count: 5 },
];

const totalSegments = 10;

export default function Hero() {
  return (
    <section className="border-b border-border bg-base py-8 sm:py-12 lg:py-14">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7 flex flex-col">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase text-muted">
              <span
                className="h-2 w-2 rounded-[1px] border border-muted/70 shrink-0"
                aria-hidden="true"
              />
              <span>DISTRICT HOSPITAL OPD</span>
            </div>

            <h1 className="mt-4 text-[34px] sm:text-5xl font-semibold text-ink tracking-[-0.03em] leading-[1.08]">
              Streamline OPD
              <br />
              Patient Intake
            </h1>

            <p className="mt-4 text-sm sm:text-[15px] text-muted leading-relaxed max-w-md">
              A voice-assisted registration and queue prototype for government
              and district hospital OPDs.
            </p>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
              <Link
                href="/intake"
                className="inline-flex items-center gap-2 w-fit rounded-sm border border-ink bg-ink px-4 py-2.5 text-[13px] font-medium text-surface hover:bg-ink/90 transition-colors"
              >
                <svg
                  className="h-4 w-4 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.75}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z"
                  />
                </svg>
                <span>Start voice intake</span>
              </Link>

              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 w-fit rounded-sm border border-border bg-surface px-4 py-2.5 text-[13px] font-medium text-ink hover:bg-base transition-colors"
              >
                <span>View live queue</span>
                <svg
                  className="h-3.5 w-3.5 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.75}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                  />
                </svg>
              </Link>
            </div>

            <div className="mt-7 border-t border-border pt-4">
              <p className="text-xs sm:text-[13px] text-muted tabular-nums leading-relaxed">
                <span className="font-semibold text-ink">Counters:</span> 26
                active
                <span className="mx-2 text-border" aria-hidden="true">
                  ·
                </span>
                <span className="font-semibold text-ink">Avg wait:</span> 6m
                <span className="mx-2 text-border" aria-hidden="true">
                  ·
                </span>
                <span>Hindi / English</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-sm border border-border bg-surface">
              <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
                <h2 className="text-[13px] font-semibold text-ink">
                  Counter breakdown
                </h2>
                <span className="rounded-sm border border-border bg-base px-2 py-0.5 font-mono text-[10px] tracking-[0.12em] uppercase text-muted">
                  SAMPLE
                </span>
              </div>

              <div className="px-5 py-4 space-y-4">
                {departmentCounters.map((dept) => (
                  <div key={dept.name}>
                    <div className="flex items-center justify-between text-xs sm:text-[13px]">
                      <span className="text-ink">{dept.name}</span>
                      <span className="font-mono text-xs tabular-nums text-ink">
                        {String(dept.count).padStart(2, "0")}
                      </span>
                    </div>
                    <div
                      className="mt-1.5 grid grid-cols-10 gap-1"
                      aria-label={`${dept.name}: ${dept.count} of ${totalSegments} counters active`}
                    >
                      {Array.from({ length: totalSegments }).map((_, idx) => (
                        <span
                          key={idx}
                          className={
                            idx < dept.count
                              ? "h-1.5 rounded-[1px] bg-[#52525B]"
                              : "h-1.5 rounded-[1px] bg-[#E5E7EB]"
                          }
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 border-t border-border bg-base/40 px-5 py-3 text-xs text-muted">
                <span
                  className="h-2 w-2 rounded-[1px] bg-muted/70 shrink-0"
                  aria-hidden="true"
                />
                <span>Active counters by department</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
