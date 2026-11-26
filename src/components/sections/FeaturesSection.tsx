'use client'

import { useQuery } from '@tanstack/react-query'
import { fetchFeatures } from '@/lib/api'
import { Section, SectionHeader } from '@/components/ui/Section'
import { BulletList } from '@/components/ui/Grid'
import { StripedSkeleton } from '@/components/ui/Skeleton'
import AnimatedSection from '@/components/ui/AnimatedSection'
import LazyImage from '@/components/LazyImage'

function FeatureSkeleton({
  imagePosition,
}: {
  imagePosition: 'left' | 'right'
}) {
  const isLeft = imagePosition === 'left'
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
      {isLeft && (
        <StripedSkeleton className="aspect-video w-full shadow-[6px_6px_0px_0px_#111827]" />
      )}
      <div>
        <StripedSkeleton className="h-8 w-3/4 mb-4 shadow-[4px_4px_0px_0px_#111827]" />
        <StripedSkeleton className="h-4 w-full mb-2" />
        <StripedSkeleton className="h-4 w-5/6 mb-4" />
        {Array.from({ length: 4 }).map((_, i) => (
          <StripedSkeleton key={i} className="h-4 w-2/3 mb-2" />
        ))}
      </div>
      {!isLeft && (
        <StripedSkeleton className="aspect-video w-full shadow-[6px_6px_0px_0px_#111827]" />
      )}
    </div>
  )
}

export default function FeaturesSection() {
  const { data, isLoading } = useQuery({
    queryKey: ['features'],
    queryFn: fetchFeatures,
  })

  return (
    <Section id="fitur">
      <AnimatedSection animation="fade-up">
        <SectionHeader
          title="Fitur Mendalam"
          description="Dua kemampuan utama yang membedakan ARKHI dari software proyek biasa."
        />
      </AnimatedSection>

      <div className="space-y-16 sm:space-y-20">
        {isLoading
          ? Array.from({ length: 2 }).map((_, i) => (
              <FeatureSkeleton
                key={i}
                imagePosition={i === 0 ? 'left' : 'right'}
              />
            ))
          : data?.map((feature, i) => (
              <AnimatedSection
                key={feature.id}
                animation="fade-up"
                delay={i * 200}
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                  {feature.imagePosition === 'left' && (
                    <div className="transition-all duration-500 hover:scale-[1.02]">
                      <LazyImage
                        src={`/api/placeholder?q=${feature.id}`}
                        alt={feature.title}
                        label="Dashboard Preview"
                      />
                    </div>
                  )}
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-[#111827] mb-4">
                      {feature.title}
                    </h3>
                    <p className="text-[#111827]/70 text-lg font-medium leading-relaxed mb-6">
                      {feature.description}
                    </p>
                    <BulletList items={feature.details} />
                  </div>
                  {feature.imagePosition === 'right' && (
                    <div className="transition-all duration-500 hover:scale-[1.02]">
                      <LazyImage
                        src={`/api/placeholder?q=${feature.id}`}
                        alt={feature.title}
                        label="AI Dashboard"
                      />
                    </div>
                  )}
                </div>
              </AnimatedSection>
            ))}
      </div>
    </Section>
  )
}
