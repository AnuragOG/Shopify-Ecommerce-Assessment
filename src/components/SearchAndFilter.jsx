import { SORT_OPTIONS } from '../hooks/useProducts'

const SORT_LABELS = {
  [SORT_OPTIONS.DEFAULT]: 'Default',
  [SORT_OPTIONS.PRICE_ASC]: 'Price: Low → High',
  [SORT_OPTIONS.PRICE_DESC]: 'Price: High → Low',
}

export default function SearchAndFilter({
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  sortOrder,
  setSortOrder,
  categories,
  resultCount,
  totalCount,
  isFiltered,
  onReset,
}) {
  return (
    <div className="bg-white/70 backdrop-blur-sm border border-gray-200/60 rounded-2xl p-5 shadow-sm">
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        {/* Search */}
        <div className="relative flex-1">
          <label htmlFor="search" className="sr-only">
            Search products by title
          </label>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            id="search"
            type="search"
            placeholder="Search products…"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-field pl-10"
          />
        </div>

        {/* Category */}
        <div className="relative">
          <label htmlFor="category" className="sr-only">
            Filter by category
          </label>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
          <select
            id="category"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="select-field pr-10 min-w-[180px]"
          >
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </option>
            ))}
          </select>
        </div>

        {/* Sort */}
        <div className="relative">
          <label htmlFor="sort" className="sr-only">
            Sort by price
          </label>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
          <select
            id="sort"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="select-field pr-10 min-w-[200px]"
          >
            {Object.entries(SORT_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results summary */}
      <div className="mt-4 flex items-center justify-between flex-wrap gap-2">
        <p className="text-xs font-mono text-gray-400">
          Showing{' '}
          <span className="font-semibold text-gray-700">{resultCount}</span>
          {' '}of{' '}
          <span className="font-semibold text-gray-700">{totalCount}</span> products
        </p>

        {isFiltered && (
          <button
            onClick={onReset}
            className="text-xs font-body text-rose-400 hover:text-rose-600 transition-colors
                       duration-150 flex items-center gap-1 focus:outline-none focus:underline"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-3.5 w-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
            Clear filters
          </button>
        )}
      </div>
    </div>
  )
}
