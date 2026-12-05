import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-5 py-24 text-center">
      <span className="ledger-num text-6xl font-semibold text-brass">404</span>
      <h1 className="mt-4 font-display text-2xl font-semibold text-ink">
        This entry isn't in the ledger.
      </h1>
      <p className="mt-2 text-sm text-ink/60">
        The page you're looking for may have been moved, renamed, or never existed.
      </p>
      <Link
        to="/"
        className="mt-6 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream transition hover:bg-sageDark"
      >
        Back to home
      </Link>
    </div>
  )
}
