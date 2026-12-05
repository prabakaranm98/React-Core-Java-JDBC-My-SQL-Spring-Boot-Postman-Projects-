import { Link } from 'react-router-dom'
import { useFetch } from '../hooks/useFetch.js'
import ProductCard from '../components/ProductCard.jsx'
import Loader from '../components/Loader.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'

const categoryTiles = [
  {
    name: 'Electronics',
    slug: 'electronics',
    blurb: 'Headphones, monitors and small gadgets that earn their shelf space.',
    emoji: '🎧',
  },
  {
    name: 'Jewelery',
    slug: 'jewelery',
    blurb: 'Rings and pendants in gold and silver, sized for everyday wear.',
    emoji: '💍',
  },
  {
    name: "Men's clothing",
    slug: "men's clothing",
    blurb: 'Jackets and tees built from fabric that holds its shape.',
    emoji: '🧥',
  },
  {
    name: "Women's clothing",
    slug: "women's clothing",
    blurb: 'Layers and staples designed to move between seasons.',
    emoji: '👗',
  },
]

export default function Home() {
  const { data: products, loading, error } = useFetch('https://fakestoreapi.com/products')

  const featured = products
    ? [...products].sort((a, b) => b.rating?.rate - a.rating?.rate).slice(0, 4)
    : []

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-ink/10 bg-cream">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
          <div className="flex flex-col justify-center">
            <span className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-brass">
              Entry No. 001 — Welcome
            </span>
            <h1 className="font-display text-4xl font-semibold leading-[1.1] text-ink sm:text-5xl">
              Goods worth keeping a ledger of.
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink/70">
              Marchand is a small catalog of electronics, jewelry and clothing — every
              piece picked the way a merchant once picked stock for a shop window, not
              a warehouse.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/products"
                className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream transition hover:bg-sageDark"
              >
                Browse the catalog
              </Link>
              <Link
                to="/about"
                className="rounded-full border border-ink/20 px-6 py-3 text-sm font-semibold text-ink transition hover:border-brass hover:text-brass"
              >
                Our story
              </Link>
            </div>
          </div>
          <div className="relative flex items-center justify-center">
            <div className="grid grid-cols-2 gap-4">
              {categoryTiles.map((tile, i) => (
                <Link
                  key={tile.slug}
                  to={`/products/category/${encodeURIComponent(tile.slug)}`}
                  className={`flex h-32 w-32 flex-col items-center justify-center gap-1 rounded-xl border border-ink/10 bg-white/70 text-center shadow-sm transition hover:-translate-y-1 hover:border-brass sm:h-36 sm:w-36 ${
                    i % 2 === 1 ? 'mt-6' : ''
                  }`}
                >
                  <span className="text-2xl">{tile.emoji}</span>
                  <span className="px-2 text-xs font-medium text-ink/80">{tile.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Category strip */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-sage">
              Shop by department
            </span>
            <h2 className="mt-2 font-display text-2xl font-semibold text-ink">
              Four departments, one counter
            </h2>
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categoryTiles.map((tile) => (
            <Link
              key={tile.slug}
              to={`/products/category/${encodeURIComponent(tile.slug)}`}
              className="group rounded-lg border border-ink/10 bg-white/60 p-6 transition hover:border-brass hover:shadow-md"
            >
              <span className="text-3xl">{tile.emoji}</span>
              <h3 className="mt-4 font-display text-lg font-medium text-ink">{tile.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{tile.blurb}</p>
              <span className="mt-4 inline-block text-sm font-semibold text-brass group-hover:underline">
                Shop now →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured products (API integration) */}
      <section className="mx-auto max-w-6xl px-5 pb-20">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-sage">
              Top rated
            </span>
            <h2 className="mt-2 font-display text-2xl font-semibold text-ink">
              What customers keep buying
            </h2>
          </div>
          <Link to="/products" className="hidden text-sm font-semibold text-brass hover:underline sm:inline">
            View full catalog →
          </Link>
        </div>

        {loading && <Loader label="Fetching this week's picks…" />}
        {error && <ErrorMessage message={error} />}
        {!loading && !error && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
