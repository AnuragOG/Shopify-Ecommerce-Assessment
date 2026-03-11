import { useCart } from '../context/CartContext'

export default function CartDrawer({ open, onClose }) {
  const { items, removeItem, clearCart, totalItems, totalPrice } = useCart()

  return (
    <>
      {/* Overlay */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 z-50 bg-black/30 backdrop-blur-sm transition-opacity duration-300
                    ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      />

      {/* Drawer */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className={`fixed top-0 right-0 z-50 h-full w-full max-w-sm bg-white shadow-2xl
                    flex flex-col transition-transform duration-300 ease-in-out
                    ${open ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <h2 className="font-display font-semibold text-lg text-gray-900">
            Your Cart
            {totalItems > 0 && (
              <span className="ml-2 text-sm font-mono font-normal text-gray-400">
                ({totalItems} items)
              </span>
            )}
          </h2>
          <button
            onClick={onClose}
            aria-label="Close cart"
            className="p-2 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-100
                       transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-gray-300"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24"
                 fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center gap-3 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-gray-400"
                     fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round"
                        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <p className="font-body text-gray-500 text-sm">Your cart is empty</p>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li key={item.id} className="flex gap-3 items-start py-3 border-b border-gray-50 last:border-0">
                  <div className="w-14 h-14 rounded-lg bg-gray-50 border border-gray-100 flex-shrink-0 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-contain p-1"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-body font-medium text-gray-800 line-clamp-2 leading-snug">
                      {item.title}
                    </p>
                    <div className="mt-1 flex items-center justify-between">
                      <span className="text-sm font-mono font-semibold text-gray-900">
                        ${(item.price * item.qty).toFixed(2)}
                        {item.qty > 1 && (
                          <span className="text-xs text-gray-400 font-normal ml-1">×{item.qty}</span>
                        )}
                      </span>
                      <button
                        onClick={() => removeItem(item.id)}
                        aria-label={`Remove ${item.title} from cart`}
                        className="text-xs text-rose-400 hover:text-rose-600 font-body transition-colors duration-150
                                   focus:outline-none focus:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-gray-100 px-6 py-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-body text-sm text-gray-500">Subtotal</span>
              <span className="font-mono font-bold text-gray-900 text-lg">
                ${totalPrice.toFixed(2)}
              </span>
            </div>
            <button
              className="w-full btn-primary py-3 text-base"
              onClick={() => alert('Checkout is not implemented in this demo.')}
            >
              Checkout
            </button>
            <button
              onClick={clearCart}
              className="w-full text-sm text-gray-400 hover:text-gray-600 font-body
                         transition-colors duration-150 focus:outline-none focus:underline"
            >
              Clear cart
            </button>
          </div>
        )}
      </aside>
    </>
  )
}
