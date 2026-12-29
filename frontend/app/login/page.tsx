export default function Login() {
  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-lg mx-auto">
      <div className="rounded-xl border border-border bg-surface p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-ink mb-2">
          Staff Login
        </h1>
        <p className="text-muted mb-8">
          Sign in to access the OPD queue and patient management portal.
        </p>

        <form className="space-y-4" noValidate>
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-ink">
              Email address
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              required
              className="w-full rounded-lg border border-border px-3 py-2 text-ink placeholder-muted focus:ring-2 focus:ring-accent focus:border-accent outline-none"
              placeholder="name@clinic.com"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium text-ink">
              Password
            </label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              required
              className="w-full rounded-lg border border-border px-3 py-2 text-ink placeholder-muted focus:ring-2 focus:ring-accent focus:border-accent outline-none"
              placeholder="••••••••"
            />
          </div>
          <button
            type="submit"
            className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-surface bg-accent hover:bg-accent/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent transition-colors"
          >
            Sign in
          </button>
          <p className="text-center text-sm text-muted">
            Need an account?{" "}
            <a href="#" className="font-medium text-accent hover:underline">
              Sign up
            </a>
          </p>
        </form>
        <p className="mt-6 text-xs text-muted text-center">
          Shell form — no auth persistence in scope.
        </p>
      </div>
    </div>
  );
}
