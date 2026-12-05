import { NavLink, Outlet, useParams, useSearchParams } from 'react-router-dom'
import { useFetch } from '../hooks/useFetch.js'

export default function ProductsLayout() {
  const { categoryName } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const { data: categories } = useFetch('https://fakestoreapi.com/products/categories')

  const search = searchParams.get('search') || ''
  const sort = searchParams.get('sort') || 'default'

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams)
    if (value) {
      next.set(key, value)
    } else {
      next.delete(key)
    }
    setSearchParams(next)
  }

  const linkClass = ({ isActive }) =>
    `block rounded-md px-3 py-2 text-sm font-medium transition ${
      isActive ? 'bg-ink text-cream' : 'text-ink/70 hover:bg-parchment'
    }`

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <div className="mb-8">
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-sage">
          The catalog
        </span>
        <h1 className="mt-2 font-display text-3xl font-semibold text-ink">
          {categoryName ? decodeURIComponent(categoryName) : 'Everything in stock'}
        </h1>
      </div>

      <div className="flex flex-col gap-8 md:flex-row">
        {/* Sidebar — nested routing between departments */}
        <aside className="w-full shrink-0 md:w-52">
          <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-ink/50">
            Departments
          </h2>
          <nav className="flex flex-row flex-wrap gap-2 md:flex-col md:gap-1">
            <NavLink to="/products" end className={linkClass}>
              All items
            </NavLink>
            {categories?.map((cat) => (
              <NavLink
                key={cat}
                to={`/products/category/${encodeURIComponent(cat)}`}
                className={linkClass}
              >
                {cat}
              </NavLink>
            ))}
          </nav>
        </aside>

        {/* Main column: search + sort (URL search params) + nested route outlet */}
        <div className="flex-1">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 sm:max-w-xs">
              <input
                type="text"
                value={search}
                onChange={(e) => updateParam('search', e.target.value)}
                placeholder="Search this department…"
                className="w-full rounded-full border border-ink/15 bg-white px-4 py-2 text-sm outline-none transition focus:border-brass"
                aria-label="Search products"
              />
            </div>
            <select
              value={sort}
              onChange={(e) => updateParam('sort', e.target.value === 'default' ? '' : e.target.value)}
              className="rounded-full border border-ink/15 bg-white px-4 py-2 text-sm outline-none transition focus:border-brass"
              aria-label="Sort products"
            >
              <option value="default">Sort: Featured</option>
              <option value="price-asc">Price: Low to high</option>
              <option value="price-desc">Price: High to low</option>
              <option value="rating">Rating: Best first</option>
            </select>
          </div>

          <Outlet />
        </div>
      </div>
    </div>
  )
}
