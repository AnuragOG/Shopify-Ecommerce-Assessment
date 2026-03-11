export default function EmptyState({ onReset }) {
  return (
    <div className="col-span-full flex flex-col items-center justify-center py-24 gap-5 text-center">
      <div className="relative">
        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-9 w-9 text-gray-300"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <div className="absolute -top-1 -right-1 w-6 h-6 bg-rose-100 rounded-full flex items-center justify-center">
          <span className="text-rose-400 text-xs font-mono font-bold">0</span>
        </div>
      </div>

      <div className="space-y-1.5">
        <h3 className="font-display font-semibold text-xl text-gray-800">
          No products found
        </h3>
        <p className="font-body text-sm text-gray-400 max-w-xs">
          Try adjusting your search terms or clearing the filters to see more results.
        </p>
      </div>

      <button
        onClick={onReset}
        className="btn-primary px-6 py-2.5"
      >
        Clear all filters
      </button>
    </div>
  )
}
