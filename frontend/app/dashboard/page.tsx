export default function Dashboard() {
  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold text-ink mb-2">
          Dashboard
        </h1>
        <p className="text-muted mb-8">
          Overview of the OPD queue, active registrations, and staff
          assignments.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="rounded-xl border border-border bg-surface p-6 shadow-sm"
            >
              <p className="text-sm font-semibold text-ink">
                Queue Card {i}
              </p>
              <p className="mt-1 text-xs text-muted">
                Shell placeholder — replace with live queue data.
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-border bg-surface p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-ink mb-4">
            Queue Shell
          </h2>
          <p className="text-sm text-muted">
            This shell represents the live queue listing. Integrate backend
            patient/token data here in later weeks.
          </p>
        </div>
      </div>
    </div>
  );
}
