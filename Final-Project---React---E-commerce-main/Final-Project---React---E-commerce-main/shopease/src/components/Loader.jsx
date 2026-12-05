export default function Loader({ label = 'Loading…' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-20 text-sage">
      <div className="h-9 w-9 animate-spin rounded-full border-2 border-sage/25 border-t-brass" />
      <p className="font-body text-sm tracking-wide">{label}</p>
    </div>
  )
}
