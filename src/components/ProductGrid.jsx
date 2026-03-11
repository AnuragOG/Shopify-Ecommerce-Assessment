import ProductCard from './ProductCard'
import SkeletonCard from './SkeletonCard'
import EmptyState from './EmptyState'

const SKELETON_COUNT = 8

export default function ProductGrid({ products, loading, onReset }) {
  if (loading) {
    return (
      <section
        aria-label="Loading products"
        aria-busy="true"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </section>
    )
  }

  if (products.length === 0) {
    return (
      <section className="grid grid-cols-1">
        <EmptyState onReset={onReset} />
      </section>
    )
  }

  return (
    <section
      aria-label={`${products.length} products`}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </section>
  )
}
