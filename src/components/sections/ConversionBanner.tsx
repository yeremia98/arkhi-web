import Link from 'next/link'
import Button from '@/components/ui/Button'
import AnimatedSection from '@/components/ui/AnimatedSection'

export default function ConversionBanner() {
  return (
    <section className="bg-[#16A34A] border-b-4 border-[#111827]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="max-w-3xl mx-auto text-center">
          <AnimatedSection animation="fade-up">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111827] mb-4 leading-tight">
              Jelajahi sistemnya dengan santai
            </h2>
            <p className="text-lg text-[#111827]/80 font-medium mb-8 max-w-2xl mx-auto">
              Mulai dari workflow yang sudah dikenal tim, lalu lihat apakah
              struktur yang lebih terhubung cocok dengan cara kerja Anda.
            </p>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={200}>
            <Link href="/auth">
              <Button variant="secondary" size="lg">
                Buat Akun Gratis
              </Button>
            </Link>
            <p className="mt-4 text-sm text-[#111827]/70 font-medium">
              Gratis 14 hari percobaan. Tanpa kartu kredit.
            </p>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
