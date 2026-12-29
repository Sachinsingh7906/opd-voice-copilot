import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative px-4 py-12 sm:px-6 lg:px-8 lg:py-24">
      <div className="max-w-7xl mx-auto">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300">
              AI-Powered &bull; Voice-First
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 dark:text-white leading-tight">
              Streamline OPD Patient Intake with Voice
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-xl leading-relaxed">
              Convert spoken patient details into verified OPD registration forms
              and live queue tokens — faster, safer, and hands-free.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/intake"
                className="flex items-center justify-center gap-2 px-6 py-3 text-base font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors"
              >
                Start Voice Registration
              </Link>
              <Link
                href="/dashboard"
                className="flex items-center justify-center gap-2 px-6 py-3 text-base font-semibold text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:text-gray-200 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700 transition-colors"
              >
                View Dashboard
              </Link>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="relative h-64 sm:h-80 lg:h-96 w-full max-w-md rounded-2xl border border-gray-200 bg-gray-50 p-4 shadow-lg dark:border-gray-800 dark:bg-gray-800/50">
              <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/10 to-transparent rounded-2xl" />
              <div className="relative z-10 flex flex-col items-center gap-4 p-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400">
                  <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                  </svg>
                </div>
                <div className="flex flex-col items-center gap-2 text-center">
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">0</span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">Today's Tokens</span>
                </div>
                <div className="flex flex-col items-center gap-2 text-center">
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">247</span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">Registrations</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
