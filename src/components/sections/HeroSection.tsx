import Link from 'next/link'
import { SectionBadge } from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import AnimatedSection from '@/components/ui/AnimatedSection'

export default function HeroSection() {
  return (
    <section className="border-b-4 border-[#111827] bg-[#FAFAF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-14 pb-12 sm:pb-16">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection animation="fade-up">
            <SectionBadge>All-in-One Operasional Proyek</SectionBadge>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={150}>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-[#111827] leading-[1.1] tracking-tight mb-6">
              Operasional Proyek dalam
              <br />
              <span className="bg-[#F59E0B] px-2">Satu Sistem</span>
            </h1>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={300}>
            <p className="text-lg sm:text-xl text-[#111827]/80 max-w-2xl mx-auto mb-10 font-medium">
              Kelola RAB, progress, pengadaan, alat berat, dan tagihan proyek
              dalam satu tempat. Data terhubung dari lapangan hingga kantor
              pusat.
            </p>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={450}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/auth">
                <Button variant="primary" size="lg">
                  Buat Akun Gratis
                </Button>
              </Link>
              <Button variant="secondary" size="lg">
                Lihat Tampilan
              </Button>
            </div>
            <p className="mt-4 text-sm text-[#111827]/60 font-medium">
              Gratis 14 hari percobaan. Tanpa kartu kredit.
            </p>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
