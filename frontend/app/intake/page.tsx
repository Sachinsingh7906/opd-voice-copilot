export default function Intake() {
  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
        Voice Intake
      </h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8">
        AI-assisted patient registration shell. Speak patient details to generate
        a verified OPD registration form.
      </p>

      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Registration Form
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
          Placeholder for the voice-to-form intake UI. Connect Gemini
          speech-to-structured-JSON extraction here in later weeks.
        </p>

        <div className="space-y-3">
          <div className="flex items-center gap-3 px-3 py-2 rounded-lg border border-gray-300 bg-gray-50 dark:border-gray-700 dark:bg-gray-800">
            <svg className="h-5 w-5 text-indigo-600 dark:text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
            </svg>
            <span className="text-sm text-gray-600 dark:text-gray-300">
              Microphone input (shell)
            </span>
          </div>
          <div className="flex items-center gap-3 px-3 py-2 rounded-lg border border-gray-300 bg-gray-50 dark:border-gray-700 dark:bg-gray-800">
            <svg className="h-5 w-5 text-gray-400 dark:text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span className="text-sm text-gray-600 dark:text-gray-300">
              Structured JSON output (shell)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
