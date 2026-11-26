import { Section, SectionHeader } from '@/components/ui/Section'
import AnimatedSection from '@/components/ui/AnimatedSection'

const workflowSteps = [
  { step: '1', label: 'RAB & Anggaran' },
  { step: '2', label: 'Pengadaan' },
  { step: '3', label: 'Inventory' },
  { step: '4', label: 'Progress' },
  { step: '5', label: 'Tagihan' },
  { step: '6', label: 'Pembayaran' },
]

export default function WorkflowSection() {
  return (
    <Section>
      <AnimatedSection animation="fade-up">
        <SectionHeader
          title="Alur Kerja yang Saling Terhubung"
          description="Di banyak proyek, satu dokumen diam-diam membuat tanggung jawab berikutnya: RAB memengaruhi pengadaan, pengadaan memengaruhi stok, progress memengaruhi tagihan, dan tagihan memengaruhi kas."
        />
      </AnimatedSection>

      <AnimatedSection animation="fade-up" delay={200}>
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
          {workflowSteps.map((item, i) => (
            <div
              key={item.step}
              className="flex items-center gap-3 bg-[#FAFAF8] border-4 border-[#111827] px-5 py-3 shadow-[4px_4px_0px_0px_#111827] transition-all duration-300 hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_#111827]"
              style={{
                animation: `fadeInUp 0.5s ease-out ${i * 0.1}s both`,
              }}
            >
              <span className="flex items-center justify-center w-8 h-8 bg-[#F59E0B] border-2 border-[#111827] font-extrabold text-sm">
                {item.step}
              </span>
              <span className="font-bold text-[#111827]">{item.label}</span>
            </div>
          ))}
        </div>
      </AnimatedSection>
    </Section>
  )
}
