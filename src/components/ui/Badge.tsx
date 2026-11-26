interface BadgeProps {
  children: React.ReactNode
  className?: string
}

export function Badge({ children, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-block px-3 py-1 bg-[#111827] text-[#FAFAF8] text-xs font-bold uppercase tracking-wider ${className}`}
    >
      {children}
    </span>
  )
}

export function SectionBadge({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-block border-4 border-[#111827] bg-[#F59E0B] px-4 py-1 mb-6 font-bold text-sm uppercase tracking-wider text-[#111827]">
      {children}
    </div>
  )
}
