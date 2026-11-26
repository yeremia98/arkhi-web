'use client'

import { useQuery } from '@tanstack/react-query'
import { fetchTestimonials } from '@/lib/api'
import { Section } from '@/components/ui/Section'
import { Grid } from '@/components/ui/Grid'
import { Card } from '@/components/ui/Card'
import { TestimonialSkeleton } from '@/components/ui/Skeleton'
import AnimatedSection, { AnimatedCard } from '@/components/ui/AnimatedSection'

export default function TestimonialsSection() {
  const { data, isLoading } = useQuery({
    queryKey: ['testimonials'],
    queryFn: fetchTestimonials,
  })

  return (
    <Section id="testimoni">
      <AnimatedSection animation="fade-up">
        <div className="max-w-3xl mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] mb-4">
            Kisah Sukses Kontraktor dengan ARKHI
          </h2>
          <p className="text-lg text-[#111827]/70 font-medium">
            Lihat bagaimana kontraktor lain telah mentransformasi operasional
            proyek mereka.
          </p>
        </div>
      </AnimatedSection>

      <Grid cols={3}>
        {isLoading
          ? Array.from({ length: 3 }).map((_, i) => (
              <TestimonialSkeleton key={i} />
            ))
          : data?.map((t, i) => (
              <AnimatedCard key={t.id} delay={i * 120}>
                <Card>
                  <div className="text-2xl font-extrabold text-[#111827] mb-4 border-b-4 border-[#111827] pb-2">
                    {t.company}
                  </div>
                  <p className="text-[#111827]/80 font-medium leading-relaxed mb-6 grow">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <a
                    href={t.link}
                    className="inline-block font-bold text-[#111827] underline underline-offset-4 decoration-2 hover:bg-[#F59E0B] px-1 transition-colors"
                  >
                    Baca Kisah →
                  </a>
                </Card>
              </AnimatedCard>
            ))}
      </Grid>
    </Section>
  )
}
