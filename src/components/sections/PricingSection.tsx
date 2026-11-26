'use client'

import Link from 'next/link'
import { useQuery } from '@tanstack/react-query'
import { fetchPricingPlans } from '@/lib/api'
import { Section, SectionHeader } from '@/components/ui/Section'
import { Grid } from '@/components/ui/Grid'
import { StripedSkeleton } from '@/components/ui/Skeleton'
import AnimatedSection, { AnimatedCard } from '@/components/ui/AnimatedSection'

function PricingSkeleton() {
  return (
    <div className="border-4 border-[#111827] bg-[#FAFAF8] p-8 shadow-[6px_6px_0px_0px_#111827] h-full">
      <StripedSkeleton className="h-6 w-24 mb-2" />
      <StripedSkeleton className="h-10 w-32 mb-2" />
      <StripedSkeleton className="h-4 w-20 mb-6" />
      <StripedSkeleton className="h-4 w-full mb-4" />
      <StripedSkeleton className="h-3 w-full mb-2" />
      <StripedSkeleton className="h-3 w-3/4 mb-2" />
      <StripedSkeleton className="h-3 w-5/6 mb-4" />
      <StripedSkeleton className="h-12 w-full" />
    </div>
  )
}

export default function PricingSection() {
  const { data, isLoading } = useQuery({
    queryKey: ['pricing'],
    queryFn: fetchPricingPlans,
  })

  return (
    <Section id="harga">
      <AnimatedSection animation="fade-up">
        <SectionHeader
          title="Harga Sederhana"
          description="Semua paket mendapat seluruh fitur. Pilih hanya berdasarkan jumlah user aktif yang dibutuhkan."
        />
        <p className="text-sm text-[#111827]/60 font-medium text-center -mt-8 mb-12">
          Gratis 14 hari untuk satu user. Bayar bulanan, tidak ada kontrak.
        </p>
      </AnimatedSection>

      <Grid cols={4}>
        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => (
              <PricingSkeleton key={i} />
            ))
          : data?.map((plan, i) => (
              <AnimatedCard key={plan.id} delay={i * 100}>
                <div
                  className={`border-4 bg-[#FAFAF8] p-8 shadow-[6px_6px_0px_0px_#111827] flex flex-col transition-all duration-300 hover:-translate-y-1 h-full ${
                    plan.featured
                      ? 'border-[#F59E0B] shadow-[6px_6px_0px_0px_#F59E0B] hover:shadow-[8px_8px_0px_0px_#F59E0B]'
                      : 'border-[#111827] hover:shadow-[8px_8px_0px_0px_#111827]'
                  }`}
                >
                  {plan.featured && (
                    <div className="inline-block bg-[#F59E0B] border-2 border-[#111827] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#111827] self-start mb-4">
                      Rekomendasi
                    </div>
                  )}
                  <h3 className="text-xl font-extrabold text-[#111827] mb-2">
                    {plan.name}
                  </h3>
                  <div className="text-3xl font-extrabold text-[#111827] mb-1">
                    {plan.price}
                  </div>
                  <p className="text-sm font-medium text-[#111827]/60 mb-1">
                    /bulan
                  </p>
                  <p className="text-sm font-bold text-[#111827]/80 mb-6">
                    {plan.users}
                  </p>
                  <p className="text-sm font-medium text-[#111827]/70 mb-4">
                    {plan.description}
                  </p>
                  <div className="text-xs font-medium text-[#111827]/70 space-y-1.5 mb-6 flex-grow">
                    {plan.details.map((d, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <span className="mt-0.5 h-1.5 w-1.5 bg-[#111827] flex-shrink-0" />
                        {d}
                      </div>
                    ))}
                  </div>
                  <Link href="/auth" className="block">
                    <button
                      className={`w-full font-bold text-sm py-3 border-4 border-[#111827] shadow-[4px_4px_0px_0px_#111827] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_#111827] transition-all ${
                        plan.featured
                          ? 'bg-[#F59E0B] text-[#111827]'
                          : 'bg-[#FAFAF8] text-[#111827]'
                      }`}
                    >
                      Buat Akun
                    </button>
                  </Link>
                </div>
              </AnimatedCard>
            ))}
      </Grid>
    </Section>
  )
}
