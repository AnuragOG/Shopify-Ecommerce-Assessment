import { CartProvider } from './context/CartContext'
import { useProducts } from './hooks/useProducts'
import Navbar from './components/Navbar'
import SearchAndFilter from './components/SearchAndFilter'
import ProductGrid from './components/ProductGrid'
import ErrorState from './components/ErrorState'

function ProductPage() {
  const {
    products,
    loading,
    error,
    usingMock,
    categories,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    sortOrder,
    setSortOrder,
    resetFilters,
    isFiltered,
    totalCount,
    retry,
  } = useProducts()

  if (error) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <ErrorState message={error} onRetry={retry} />
      </main>
    )
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <header className="space-y-1">
        <p className="font-mono text-xs uppercase tracking-widest text-gray-400">
          Curated Collection
        </p>
        <h1 className="font-display font-bold text-4xl sm:text-5xl text-gray-900 leading-tight">
          All Products
        </h1>
        {usingMock && (
          <p className="text-xs font-mono text-amber-500 bg-amber-50 border border-amber-200
                        rounded-lg px-3 py-1.5 inline-block mt-2">
            ⚠ Live API unavailable — showing demo data
          </p>
        )}
      </header>

      <SearchAndFilter
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
        categories={categories}
        resultCount={products.length}
        totalCount={totalCount}
        isFiltered={isFiltered}
        onReset={resetFilters}
      />

      <ProductGrid
        products={products}
        loading={loading}
        onReset={resetFilters}
      />
    </main>
  )
}

export default function App() {
  return (
    <CartProvider>
      <div className="min-h-screen">
        <Navbar />
        <ProductPage />
        <footer className="border-t border-gray-200/60 mt-16 py-8 text-center">
          <p className="font-mono text-xs text-gray-400">
            Data from{' '}
            <a href="https://fakestoreapi.com" target="_blank" rel="noopener noreferrer"
               className="text-gray-600 hover:text-gray-900 underline underline-offset-2 transition-colors">
              Fake Store API
            </a>
            {' '}· Built with React + Vite + Tailwind CSS
          </p>
        </footer>
      </div>
    </CartProvider>
  )
}