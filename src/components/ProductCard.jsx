import { useState } from 'react'
import { useCart } from '../context/CartContext'

const CATEGORY_COLORS = {
  "men's clothing": 'bg-blue-50 text-blue-600',
  "women's clothing": 'bg-pink-50 text-pink-600',
  'electronics': 'bg-violet-50 text-violet-600',
  'jewelery': 'bg-amber-50 text-amber-600',
}

const getCategoryColor = (cat) =>
  CATEGORY_COLORS[cat] ?? 'bg-gray-100 text-gray-500'

export default function ProductCard({ product }) {
  const { addItem, items } = useCart()
  const [added, setAdded] = useState(false)

  const inCart = items.some((i) => i.id === product.id)

  const handleAddToCart = () => {
    addItem(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  const starCount = Math.round(product.rating?.rate ?? 0)

  return (
    <article
      className="product-card fade-up bg-white border border-gray-100 rounded-2xl overflow-hidden
                 card-hover flex flex-col h-full"
    >
      {/* Image */}
      <div className="relative bg-gray-50 flex items-center justify-center h-52 overflow-hidden group">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="max-h-40 max-w-[80%] object-contain transition-transform duration-500 group-hover:scale-110"
        />
        {/* Rating pill */}
        {product.rating && (
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm border border-gray-100
                          rounded-full px-2.5 py-1 flex items-center gap-1 shadow-sm">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-3 w-3 text-amber-400 fill-amber-400"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            <span className="text-xs font-mono font-semibold text-gray-700">
              {product.rating.rate.toFixed(1)}
            </span>
            <span className="text-xs font-mono text-gray-400">
              ({product.rating.count})
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        {/* Category */}
        <span
          className={`badge self-start font-mono uppercase tracking-wider ${getCategoryColor(product.category)}`}
        >
          {product.category}
        </span>

        {/* Title */}
        <h2
          className="font-body font-medium text-sm leading-snug text-gray-800 line-clamp-2 flex-1"
          title={product.title}
        >
          {product.title}
        </h2>

        {/* Price + CTA */}
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-50">
          <p className="font-display font-bold text-xl text-gray-900">
            ${product.price.toFixed(2)}
          </p>

          <button
            onClick={handleAddToCart}
            aria-label={`Add ${product.title} to cart`}
            className={`
              relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-body font-medium
              transition-all duration-200 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2
              ${added
                ? 'bg-emerald-600 text-white focus:ring-emerald-500'
                : inCart
                  ? 'bg-gray-100 text-gray-700 hover:bg-gray-200 focus:ring-gray-300'
                  : 'bg-gray-900 text-white hover:bg-gray-700 focus:ring-gray-900'
              }
            `}
          >
            {added ? (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none"
                     viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                Added!
              </>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none"
                     viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round"
                        d="M12 4v16m8-8H4" />
                </svg>
                {inCart ? 'Add More' : 'Add to Cart'}
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  )
}
