import { useParams, useNavigate, Link } from 'react-router-dom'
import { useState } from 'react'
import { useFetch } from '../hooks/useFetch.js'
import { useCart } from '../context/CartContext.jsx'
import Loader from '../components/Loader.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'

export default function ProductDetails() {
  const { productId } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const [justAdded, setJustAdded] = useState(false)

  const { data: product, loading, error } = useFetch(
    `https://fakestoreapi.com/products/${productId}`
  )

  const handleAddToCart = () => {
    addToCart(product)
    setJustAdded(true)
    setTimeout(() => setJustAdded(false), 1800)
  }

  if (loading) return <Loader label="Reading the ledger entry…" />
  if (error) return <ErrorMessage message={error} onRetry={() => navigate(0)} />
  if (!product || !product.id) {
    return (
      <div className="mx-auto max-w-md px-5 py-20 text-center">
        <p className="font-display text-xl text-ink">We couldn't find that item.</p>
        <Link to="/products" className="mt-4 inline-block text-sm font-semibold text-brass hover:underline">
          Back to the catalog
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-5xl px-5 py-12">
      <button
        onClick={() => navigate(-1)}
        className="mb-8 flex items-center gap-1 text-sm font-medium text-ink/60 hover:text-brass"
      >
        ← Back
      </button>

      <div className="grid gap-10 md:grid-cols-2">
        <div className="flex items-center justify-center rounded-xl border border-ink/10 bg-parchment p-10">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-80 object-contain mix-blend-multiply"
          />
        </div>

        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-sage">
            {product.category}
          </span>
          <h1 className="mt-3 font-display text-3xl font-semibold leading-tight text-ink">
            {product.title}
          </h1>

          <div className="mt-4 flex items-center gap-3">
            <span className="flex items-center gap-1 text-sm text-brass">
              {'★'.repeat(Math.round(product.rating?.rate || 0))}
              {'☆'.repeat(5 - Math.round(product.rating?.rate || 0))}
            </span>
            <span className="text-sm text-ink/50">
              {product.rating?.rate} ({product.rating?.count} reviews)
            </span>
          </div>

          <p className="mt-6 font-display text-3xl font-semibold text-ink">
            ${product.price?.toFixed(2)}
          </p>

          <p className="mt-6 max-w-prose text-sm leading-relaxed text-ink/70">
            {product.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              onClick={handleAddToCart}
              className="rounded-full bg-ink px-8 py-3 text-sm font-semibold text-cream transition hover:bg-sageDark"
            >
              Add to cart
            </button>
            {justAdded && (
              <span className="text-sm font-medium text-sage">✓ Added to your cart</span>
            )}
          </div>

          <Link
            to={`/products/category/${encodeURIComponent(product.category)}`}
            className="mt-8 inline-block text-sm font-semibold text-brass hover:underline"
          >
            More from {product.category} →
          </Link>
        </div>
      </div>
    </div>
  )
}
