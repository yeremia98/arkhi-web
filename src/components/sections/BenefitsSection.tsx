import { Section, SectionHeader } from '@/components/ui/Section'
import { Grid } from '@/components/ui/Grid'
import { Card } from '@/components/ui/Card'
import AnimatedSection, { AnimatedCard } from '@/components/ui/AnimatedSection'
import type { Benefit } from '@/lib/types'

const benefits: Benefit[] = [
  {
    icon: '🔄',
    title: 'Lebih Sedikit Pengulangan',
    description:
      'Sebagian data cukup dicatat sekali, lalu digunakan kembali pada alur kerja berikutnya. RAB cukup dibuat sekali, pengadaan dan tagihan mengacu padanya.',
  },
  {
    icon: '🔍',
    title: 'Lebih Mudah Ditelusuri',
    description:
      'Proyek, RAB, material, dan sub-kontraktor lebih mudah ditelusuri ketika menggunakan sumber data yang sama di seluruh modul.',
  },
  {
    icon: '📡',
    title: 'Lebih Mudah Dipantau',
    description:
      'Progress proyek, kas, piutang, dan utang dapat dipantau tanpa selalu menunggu rekap dari masing-masing tim di lapangan.',
  },
  {
    icon: '📈',
    title: 'Mengikuti Pertumbuhan Bisnis',
    description:
      'Proyek baru, cabang, gudang, hak akses, dan persetujuan dapat ditambahkan saat bisnis mulai lebih terstruktur dan kompleks.',
  },
]

export default function BenefitsSection() {
  return (
    <Section>
      <AnimatedSection animation="fade-up">
        <SectionHeader
          title="Operasional yang Lebih Mudah Dikelola"
          description="Data yang terhubung membantu tim mengurangi pekerjaan berulang dan menelusuri aktivitas dengan lebih mudah."
        />
      </AnimatedSection>

      <Grid cols={4}>
        {benefits.map((b, i) => (
          <AnimatedCard key={i} delay={i * 100}>
            <Card hover={false}>
              <div className="text-4xl mb-4">{b.icon}</div>
              <h3 className="text-lg font-extrabold text-[#111827] mb-3">
                {b.title}
              </h3>
              <p className="text-[#111827]/70 font-medium text-sm leading-relaxed grow">
                {b.description}
              </p>
            </Card>
          </AnimatedCard>
        ))}
      </Grid>
    </Section>
  )
}
