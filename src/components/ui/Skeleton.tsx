export function StripedSkeleton({ className }: { className?: string }) {
  return (
    <div
      className={`relative overflow-hidden border-4 border-[#111827] ${className}`}
      style={{
        background:
          'repeating-linear-gradient(45deg, #e5e5e3, #e5e5e3 10px, #d4d4d2 10px, #d4d4d2 20px)',
      }}
    >
      <div className="absolute inset-0 animate-pulse bg-black/5" />
    </div>
  )
}

export function CardSkeleton() {
  return (
    <div className="border-4 border-[#111827] bg-[#FAFAF8] p-6 shadow-[6px_6px_0px_0px_#111827] h-full">
      <StripedSkeleton className="h-6 w-3/4 mb-4" />
      <StripedSkeleton className="h-4 w-full mb-2" />
      <StripedSkeleton className="h-4 w-5/6" />
    </div>
  )
}

export function TestimonialSkeleton() {
  return (
    <div className="border-4 border-[#111827] bg-[#FAFAF8] p-6 h-full">
      <StripedSkeleton className="h-8 w-32 mb-4" />
      <StripedSkeleton className="h-4 w-full mb-2" />
      <StripedSkeleton className="h-4 w-3/4 mb-4" />
      <StripedSkeleton className="h-4 w-24" />
    </div>
  )
}

export function ImagePlaceholder({ label }: { label?: string }) {
  return (
    <div className="border-4 border-[#111827] bg-[#FAFAF8] aspect-video flex items-center justify-center relative shadow-[6px_6px_0px_0px_#111827]">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          background:
            'repeating-linear-gradient(45deg, #111827, #111827 4px, transparent 4px, transparent 8px)',
        }}
      />
      <div className="text-center">
        <div className="text-4xl mb-2">🖼️</div>
        <p className="text-[#111827] font-bold text-lg uppercase tracking-wider">
          {label || 'Image Placeholder'}
        </p>
        <span className="inline-block mt-2 px-3 py-1 bg-[#111827] text-[#FAFAF8] text-xs font-bold uppercase tracking-wider">
          Loading Badge
        </span>
      </div>
    </div>
  )
}
