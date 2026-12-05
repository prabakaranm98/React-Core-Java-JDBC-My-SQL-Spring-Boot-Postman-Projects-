export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-3 rounded-lg border border-rust/30 bg-rust/5 px-6 py-10 text-center">
      <span className="text-3xl">⚠</span>
      <p className="font-display text-lg text-rust">Something went sideways</p>
      <p className="text-sm text-ink/70">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-2 rounded-full border border-rust/40 px-5 py-2 text-sm font-medium text-rust transition hover:bg-rust hover:text-cream"
        >
          Try again
        </button>
      )}
    </div>
  )
}
