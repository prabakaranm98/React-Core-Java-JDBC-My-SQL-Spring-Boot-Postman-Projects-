import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-ink/10 bg-parchment">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <span className="font-display text-xl font-semibold text-ink">Marchand</span>
          <p className="mt-3 text-sm leading-relaxed text-ink/60">
            A small, carefully kept catalog of electronics, jewelry and everyday wear —
            chosen, not just stocked.
          </p>
        </div>

        <div>
          <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-sage">
            Shop
          </h4>
          <ul className="space-y-2 text-sm text-ink/70">
            <li><Link to="/products" className="hover:text-brass">Full catalog</Link></li>
            <li><Link to="/products/category/electronics" className="hover:text-brass">Electronics</Link></li>
            <li><Link to="/products/category/jewelery" className="hover:text-brass">Jewelry</Link></li>
            <li><Link to={`/products/category/${encodeURIComponent("men's clothing")}`} className="hover:text-brass">Men's wear</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-sage">
            Company
          </h4>
          <ul className="space-y-2 text-sm text-ink/70">
            <li><Link to="/about" className="hover:text-brass">Our story</Link></li>
            <li><Link to="/contact" className="hover:text-brass">Contact us</Link></li>
            <li><Link to="/cart" className="hover:text-brass">Your cart</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-sage">
            Ledger
          </h4>
          <p className="text-sm text-ink/60">
            Every item in the catalog is numbered like an entry in a merchant's ledger —
            a small nod to the trade's history.
          </p>
        </div>
      </div>
      <div className="border-t border-ink/10 px-5 py-5 text-center text-xs text-ink/50">
        © {new Date().getFullYear()} Marchand. Built as a training project — product data via FakeStoreAPI.
      </div>
    </footer>
  )
}
