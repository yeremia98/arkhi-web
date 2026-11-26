'use client'

import { useQuery } from '@tanstack/react-query'
import { fetchPainPoints } from '@/lib/api'
import { Section, SectionHeader } from '@/components/ui/Section'
import { Grid } from '@/components/ui/Grid'
import { Card } from '@/components/ui/Card'
import { StripedSkeleton } from '@/components/ui/Skeleton'
import AnimatedSection, { AnimatedCard } from '@/components/ui/AnimatedSection'

function PainPointCard({
  icon,
  title,
  description,
  index,
}: {
  icon: string
  title: string
  description: string
  index: number
}) {
  return (
    <AnimatedCard delay={index * 100}>
      <Card>
        <div className="text-4xl mb-4">{icon}</div>
        <h3 className="text-xl font-extrabold text-[#111827] mb-3">{title}</h3>
      <p className="text-[#111827]/70 font-medium leading-relaxed grow">
        {description}
      </p>
      </Card>
    </AnimatedCard>
  )
}

export default function PainPointsSection() {
  const { data, isLoading } = useQuery({
    queryKey: ['painPoints'],
    queryFn: fetchPainPoints,
  })

  return (
    <Section>
      <AnimatedSection animation="fade-up">
        <SectionHeader
          title="Pola yang Sering Terlihat"
          description="Spreadsheet dan chat itu berguna. Momen yang menarik muncul ketika proyek mulai cukup kompleks sehingga terlalu banyak konteks harus diingat oleh tim."
        />
      </AnimatedSection>

      <Grid cols={4}>
        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => (
              <Card key={i}>
                <StripedSkeleton className="h-8 w-8 mb-4" />
                <StripedSkeleton className="h-6 w-3/4 mb-3" />
                <StripedSkeleton className="h-4 w-full mb-2" />
                <StripedSkeleton className="h-4 w-5/6" />
              </Card>
            ))
          : data?.map((point, i) => (
              <PainPointCard key={point.id} {...point} index={i} />
            ))}
      </Grid>
    </Section>
  )
}
