import { useParams, useSearchParams, Link } from 'react-router-dom'
import { useFetch } from '../hooks/useFetch.js'
import ProductCard from '../components/ProductCard.jsx'
import Loader from '../components/Loader.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'

export default function ProductGrid() {
  const { categoryName } = useParams()
  const [searchParams] = useSearchParams()

  const search = searchParams.get('search') || ''
  const sort = searchParams.get('sort') || 'default'

  const endpoint = categoryName
    ? `https://fakestoreapi.com/products/category/${encodeURIComponent(categoryName)}`
    : 'https://fakestoreapi.com/products'

  const { data: products, loading, error, } = useFetch(endpoint)

  let visibleProducts = products || []

  if (search.trim()) {
    visibleProducts = visibleProducts.filter((p) =>
      p.title.toLowerCase().includes(search.trim().toLowerCase())
    )
  }

  if (sort === 'price-asc') {
    visibleProducts = [...visibleProducts].sort((a, b) => a.price - b.price)
  } else if (sort === 'price-desc') {
    visibleProducts = [...visibleProducts].sort((a, b) => b.price - a.price)
  } else if (sort === 'rating') {
    visibleProducts = [...visibleProducts].sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0))
  }

  if (loading) return <Loader label="Pulling items from the shelf…" />
  if (error) return <ErrorMessage message={error} />

  if (visibleProducts.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed border-ink/20 py-16 text-center">
        <span className="text-2xl">📭</span>
        <p className="font-display text-lg text-ink">No items match that search</p>
        <p className="max-w-xs text-sm text-ink/60">
          Try a different keyword, clear the search box, or check another department.
        </p>
        <Link to="/products" className="mt-2 text-sm font-semibold text-brass hover:underline">
          Reset to all items
        </Link>
      </div>
    )
  }

  return (
    <>
      <p className="mb-4 text-sm text-ink/50">
        {visibleProducts.length} item{visibleProducts.length !== 1 ? 's' : ''} found
      </p>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleProducts.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>
    </>
  )
}
