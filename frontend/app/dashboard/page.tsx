export default function Dashboard() {
  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mb-8">
          Overview of today's OPD queue, active registrations, and staff
          assignments.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900"
            >
              <p className="text-sm font-semibold text-gray-900 dark:text-white">
                Queue Card {i}
              </p>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                Shell placeholder — replace with live queue data.
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Queue Shell
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            This shell represents the live queue listing. Integrate backend
            patient/token data here in later weeks.
          </p>
        </div>
      </div>
    </div>
  );
}
