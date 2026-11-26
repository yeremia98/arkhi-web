export function Grid({
  children,
  cols = 4,
  className = '',
}: {
  children: React.ReactNode
  cols?: 1 | 2 | 3 | 4
  className?: string
}) {
  const gridCols = {
    1: 'grid grid-cols-1',
    2: 'grid grid-cols-1 md:grid-cols-2',
    3: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  }
  return (
    <div className={`${gridCols[cols]} gap-4 sm:gap-6 lg:gap-8 ${className}`}>
      {children}
    </div>
  )
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li
          key={i}
          className="flex items-start gap-3 font-medium text-[#111827]/80"
        >
          <span className="mt-1.5 h-2 w-2 bg-[#F59E0B] border-2 border-[#111827] flex-shrink-0" />
          {item}
        </li>
      ))}
    </ul>
  )
}
