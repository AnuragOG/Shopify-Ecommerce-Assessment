export default function ErrorState({ message, onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-5 text-center">
      <div className="w-20 h-20 bg-rose-50 rounded-full flex items-center justify-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-9 w-9 text-rose-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
          />
        </svg>
      </div>

      <div className="space-y-1.5">
        <h3 className="font-display font-semibold text-xl text-gray-800">
          Something went wrong
        </h3>
        <p className="font-body text-sm text-gray-400 max-w-sm">
          {message || 'We couldnt load the products. Please check your connection and try again.'}
        </p>
      </div>

      <button
        onClick={onRetry}
        className="btn-primary px-6 py-2.5"
      >
        Try again
      </button>
    </div>
  )
}
