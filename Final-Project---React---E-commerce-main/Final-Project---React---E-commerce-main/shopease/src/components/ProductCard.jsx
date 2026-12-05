import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'

export default function ProductCard({ product, index }) {
  const { addToCart } = useCart()

  const handleAdd = (e) => {
    e.preventDefault()
    addToCart(product)
  }

  return (
    <Link
      to={`/product/${product.id}`}
      className="group flex flex-col overflow-hidden rounded-lg border border-ink/10 bg-white/70 transition hover:-translate-y-1 hover:border-brass/50 hover:shadow-lg hover:shadow-ink/5"
    >
      <div className="relative flex h-48 items-center justify-center bg-parchment p-6">
        <span className="ledger-num absolute left-3 top-2 text-xs text-ink/30">
          {String(index + 1).padStart(2, '0')}
        </span>
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain mix-blend-multiply transition group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-sage">
          {product.category}
        </span>
        <h3 className="line-clamp-2 font-display text-base font-medium leading-snug text-ink">
          {product.title}
        </h3>
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="font-display text-lg font-semibold text-ink">
            ${product.price?.toFixed(2)}
          </span>
          <button
            onClick={handleAdd}
            className="rounded-full bg-sage px-4 py-1.5 text-xs font-semibold text-cream transition hover:bg-sageDark"
          >
            Add to cart
          </button>
        </div>
      </div>
    </Link>
  )
}
