import { useState } from 'react'
import { useCart } from '../context/CartContext'
import CartDrawer from './CartDrawer'

export default function Navbar() {
  const { totalItems } = useCart()
  const [cartOpen, setCartOpen] = useState(false)

  return (
    <>
      <header className="sticky top-0 z-40 bg-cream-100/80 backdrop-blur-md border-b border-gray-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-gray-900 rounded-md flex items-center justify-center">
                <span className="text-white text-xs font-mono font-bold">S</span>
              </div>
              <span className="font-display font-semibold text-lg tracking-tight text-gray-900">
                Shopify
              </span>
            </div>

            {/* Right side */}
            <div className="flex items-center gap-4">
              <span className="hidden sm:block text-xs font-mono text-gray-400 uppercase tracking-widest">
                Mini Store
              </span>

              {/* Cart button */}
              <button
                onClick={() => setCartOpen(true)}
                aria-label={`Open cart — ${totalItems} items`}
                className="relative flex items-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-lg
                           text-sm font-body font-medium transition-all duration-200
                           hover:bg-gray-700 active:scale-95 focus:outline-none focus:ring-2
                           focus:ring-gray-900 focus:ring-offset-2"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                <span>Cart</span>
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-rose-500 text-white text-xs
                                   font-mono font-bold w-5 h-5 rounded-full flex items-center
                                   justify-center animate-pulse-soft">
                    {totalItems > 99 ? '99+' : totalItems}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  )
}
