'use client'

import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { fetchFAQ } from '@/lib/api'
import { StripedSkeleton } from '@/components/ui/Skeleton'
import AnimatedSection from '@/components/ui/AnimatedSection'

function FAQSkeleton() {
  return (
    <div className="border-4 border-[#111827] p-5">
      <StripedSkeleton className="h-6 w-3/4" />
    </div>
  )
}

export default function FAQSection() {
  const { data, isLoading } = useQuery({
    queryKey: ['faq'],
    queryFn: fetchFAQ,
  })

  const [openId, setOpenId] = useState<string | null>(null)

  return (
    <section
      id="faq"
      className="border-b-4 border-[#111827] bg-[#FAFAF8] py-16 sm:py-20"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection animation="fade-up">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] mb-4 text-center">
            Pertanyaan Umum
          </h2>
          <p className="text-lg text-[#111827]/70 font-medium mb-10 text-center">
            Cari jawaban untuk pertanyaan seputar setup dan workflow ARKHI.
          </p>
        </AnimatedSection>

        <div className="space-y-4">
          {isLoading
            ? Array.from({ length: 5 }).map((_, i) => (
                <FAQSkeleton key={i} />
              ))
            : data?.map((item, i) => {
                const isOpen = openId === item.id
                return (
                  <AnimatedSection
                    key={item.id}
                    animation="fade-up"
                    delay={i * 80}
                  >
                    <div className="border-4 border-[#111827] overflow-hidden transition-all duration-300 hover:shadow-[4px_4px_0px_0px_#111827]">
                      <button
                        onClick={() => setOpenId(isOpen ? null : item.id)}
                        className="w-full flex items-center justify-between p-5 text-left font-bold text-base sm:text-lg text-[#111827] bg-[#FAFAF8] hover:bg-gray-100 transition-colors"
                      >
                        <span className="pr-4">{item.question}</span>
                        <span
                          className={`text-2xl flex-shrink-0 transition-all duration-300 ${
                            isOpen ? 'rotate-45' : ''
                          }`}
                        >
                          +
                        </span>
                      </button>
                      <div
                        className={`transition-all duration-300 overflow-hidden ${
                          isOpen ? 'max-h-96' : 'max-h-0'
                        }`}
                      >
                        <div className="px-5 pb-5 bg-[#FAFAF8] border-t-4 border-[#111827]">
                          <p className="text-[#111827]/70 font-medium leading-relaxed pt-4">
                            {item.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  </AnimatedSection>
                )
              })}
        </div>
      </div>
    </section>
  )
}
