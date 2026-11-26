'use client'

import { useQuery } from '@tanstack/react-query'
import { fetchValuePillars } from '@/lib/api'
import { Section, SectionHeader } from '@/components/ui/Section'
import { Grid } from '@/components/ui/Grid'
import { ColoredCard } from '@/components/ui/Card'
import { CardSkeleton } from '@/components/ui/Skeleton'
import AnimatedSection, { AnimatedCard } from '@/components/ui/AnimatedSection'

export default function ValuePillarsSection() {
  const { data, isLoading } = useQuery({
    queryKey: ['valuePillars'],
    queryFn: fetchValuePillars,
  })

  return (
    <Section id="solusi">
      <AnimatedSection animation="fade-up">
        <SectionHeader
          title="Sistem yang Kami Bangun"
          description="ARKHI menghubungkan RAB, pengadaan, progress, alat berat, keuangan, dan persetujuan proyek menggunakan data bisnis yang sama."
        />
      </AnimatedSection>

      <Grid cols={4}>
        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => (
              <CardSkeleton key={i} />
            ))
          : data?.map((pillar, i) => (
              <AnimatedCard key={pillar.id} delay={i * 100}>
                <ColoredCard color={pillar.color}>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#111827] mb-3">
                    {pillar.title}
                  </h3>
                <p className="text-[#111827]/80 font-medium leading-relaxed grow">
                  {pillar.description}
                </p>
                </ColoredCard>
              </AnimatedCard>
            ))}
      </Grid>
    </Section>
  )
}
