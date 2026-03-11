export default function SkeletonCard() {
  return (
    <div
      className="bg-white border border-gray-100 rounded-2xl overflow-hidden flex flex-col"
      aria-hidden="true"
    >
      {/* Image placeholder */}
      <div className="h-52 skeleton" />

      {/* Content */}
      <div className="p-5 flex flex-col gap-3">
        {/* Badge */}
        <div className="h-5 w-24 skeleton rounded-full" />

        {/* Title lines */}
        <div className="space-y-2 flex-1">
          <div className="h-4 skeleton rounded-md w-full" />
          <div className="h-4 skeleton rounded-md w-3/4" />
        </div>

        {/* Price + button */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-50">
          <div className="h-7 w-20 skeleton rounded-md" />
          <div className="h-9 w-28 skeleton rounded-lg" />
        </div>
      </div>
    </div>
  )
}
