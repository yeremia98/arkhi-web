'use client'

import { useQuery } from '@tanstack/react-query'
import { fetchModules } from '@/lib/api'
import { Section, SectionHeader } from '@/components/ui/Section'
import { Grid } from '@/components/ui/Grid'
import { StripedSkeleton } from '@/components/ui/Skeleton'
import AnimatedSection, { AnimatedCard } from '@/components/ui/AnimatedSection'

function ModuleCard({
  icon,
  title,
  items,
}: {
  icon: string
  title: string
  items: string[]
}) {
  return (
    <div className="border-4 border-[#111827] bg-[#FAFAF8] p-6 shadow-[6px_6px_0px_0px_#111827] transition-all duration-300 group hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_#111827] h-full flex flex-col">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-3xl transition-transform duration-300 group-hover:scale-110">
          {icon}
        </span>
        <h3 className="text-lg font-extrabold text-[#111827]">{title}</h3>
      </div>
      <ul className="space-y-2 grow">
        {items.map((item, i) => (
          <li
            key={i}
            className="flex items-start gap-2 text-sm font-medium text-[#111827]/70"
          >
            <span className="mt-1.5 h-1.5 w-1.5 bg-[#111827] flex-shrink-0" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

function ModulesSkeleton() {
  return (
    <div className="border-4 border-[#111827] bg-[#FAFAF8] p-6 shadow-[6px_6px_0px_0px_#111827]">
      <div className="flex items-center gap-3 mb-4">
        <StripedSkeleton className="h-8 w-8" />
        <StripedSkeleton className="h-6 w-40" />
      </div>
      {Array.from({ length: 4 }).map((_, i) => (
        <StripedSkeleton key={i} className="h-4 w-full mb-2" />
      ))}
    </div>
  )
}

export default function ModulesSection() {
  const { data, isLoading } = useQuery({
    queryKey: ['modules'],
    queryFn: fetchModules,
  })

  return (
    <Section>
      <AnimatedSection animation="fade-up">
        <SectionHeader
          title="Modul Lengkap untuk Proyek Anda"
          description="ARKHI menghubungkan penjualan, pembelian, persediaan, keuangan, dan persetujuan proyek menggunakan data bisnis yang sama."
        />
      </AnimatedSection>

      <Grid cols={4}>
        {isLoading
          ? Array.from({ length: 8 }).map((_, i) => (
              <ModulesSkeleton key={i} />
            ))
          : data?.map((mod, i) => (
              <AnimatedCard key={mod.id} delay={i * 80}>
                <ModuleCard {...mod} />
              </AnimatedCard>
            ))}
      </Grid>
    </Section>
  )
}
