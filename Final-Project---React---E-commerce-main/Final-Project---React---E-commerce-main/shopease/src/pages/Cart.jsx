import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useCart } from '../context/CartContext.jsx'

export default function Cart() {
  const { cartItems, removeFromCart, increaseQty, decreaseQty, clearCart, totalPrice, totalItems } = useCart()
  const navigate = useNavigate()
  const [checkedOut, setCheckedOut] = useState(false)

  const handleCheckout = () => {
    setCheckedOut(true)
    clearCart()
    setTimeout(() => navigate('/'), 2500)
  }

  if (checkedOut) {
    return (
      <div className="mx-auto max-w-md px-5 py-24 text-center">
        <span className="text-4xl">✓</span>
        <h1 className="mt-4 font-display text-2xl font-semibold text-ink">Order placed</h1>
        <p className="mt-2 text-sm text-ink/60">
          This is a demo checkout — no real payment was taken. Redirecting you home…
        </p>
      </div>
    )
  }

  if (cartItems.length === 0) {
    return (
      <div className="mx-auto max-w-md px-5 py-24 text-center">
        <span className="text-4xl">🧺</span>
        <h1 className="mt-4 font-display text-2xl font-semibold text-ink">Your cart is empty</h1>
        <p className="mt-2 text-sm text-ink/60">
          Nothing in the basket yet. Go find something worth carrying home.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-block rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream hover:bg-sageDark"
        >
          Browse the catalog
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl px-5 py-12">
      <h1 className="font-display text-3xl font-semibold text-ink">
        Your cart <span className="text-base font-normal text-ink/50">({totalItems} item{totalItems !== 1 ? 's' : ''})</span>
      </h1>

      <div className="mt-8 space-y-4">
        {cartItems.map((item) => (
          <div
            key={item.id}
            className="flex flex-col gap-4 rounded-lg border border-ink/10 bg-white/60 p-4 sm:flex-row sm:items-center"
          >
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-md bg-parchment p-2">
              <img src={item.image} alt={item.title} className="h-full w-full object-contain mix-blend-multiply" />
            </div>

            <div className="flex-1">
              <Link to={`/product/${item.id}`} className="line-clamp-2 font-display text-sm font-medium text-ink hover:text-brass">
                {item.title}
              </Link>
              <p className="mt-1 text-xs uppercase tracking-wide text-sage">{item.category}</p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => decreaseQty(item.id)}
                className="h-8 w-8 rounded-full border border-ink/20 text-sm font-semibold text-ink hover:border-brass"
                aria-label={`Decrease quantity of ${item.title}`}
              >
                −
              </button>
              <span className="w-6 text-center text-sm font-medium">{item.quantity}</span>
              <button
                onClick={() => increaseQty(item.id)}
                className="h-8 w-8 rounded-full border border-ink/20 text-sm font-semibold text-ink hover:border-brass"
                aria-label={`Increase quantity of ${item.title}`}
              >
                +
              </button>
            </div>

            <div className="w-20 text-right font-display font-semibold text-ink">
              ${(item.price * item.quantity).toFixed(2)}
            </div>

            <button
              onClick={() => removeFromCart(item.id)}
              className="text-xs font-semibold text-rust hover:underline"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-col items-end gap-4 border-t border-ink/10 pt-6">
        <div className="flex w-full max-w-xs items-center justify-between text-sm text-ink/60">
          <span>Subtotal</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>
        <div className="flex w-full max-w-xs items-center justify-between text-sm text-ink/60">
          <span>Shipping</span>
          <span>Free</span>
        </div>
        <div className="flex w-full max-w-xs items-center justify-between font-display text-lg font-semibold text-ink">
          <span>Total</span>
          <span>${totalPrice.toFixed(2)}</span>
        </div>
        <div className="flex w-full max-w-xs flex-col gap-2">
          <button
            onClick={handleCheckout}
            className="rounded-full bg-ink py-3 text-sm font-semibold text-cream transition hover:bg-sageDark"
          >
            Checkout
          </button>
          <button
            onClick={clearCart}
            className="rounded-full border border-ink/15 py-3 text-sm font-medium text-ink/70 transition hover:border-rust hover:text-rust"
          >
            Clear cart
          </button>
        </div>
      </div>
    </div>
  )
}
