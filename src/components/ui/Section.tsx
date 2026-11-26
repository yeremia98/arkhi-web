import { SECTION } from '@/lib/constants'

interface SectionProps {
  children: React.ReactNode
  id?: string
  className?: string
}

export function Section({ children, id, className = '' }: SectionProps) {
  return (
    <section
      id={id}
      className={`${SECTION.wrapper} ${className}`}
    >
      <div className={SECTION.inner}>{children}</div>
    </section>
  )
}

interface SectionHeaderProps {
  title: string
  description?: string
}

export function SectionHeader({ title, description }: SectionHeaderProps) {
  return (
    <div className={SECTION.header}>
      <h2 className={SECTION.title}>{title}</h2>
      {description && (
        <p className={SECTION.description}>{description}</p>
      )}
    </div>
  )
}
