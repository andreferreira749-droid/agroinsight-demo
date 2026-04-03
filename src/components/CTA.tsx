import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

interface CTAProps {
  onGetDemo: () => void
}

export default function CTA({ onGetDemo }: CTAProps) {
  return (
    <section className="py-24 bg-[var(--background)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative bg-gradient-to-br from-[var(--primary)]/20 via-[var(--primary)]/10 to-transparent border border-[var(--primary)]/20 rounded-2xl p-8 sm:p-12 lg:p-16 overflow-hidden"
        >
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--primary)]/20 rounded-full blur-[150px]" />
          
          <div className="relative max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--foreground)] text-balance">
              Pronto para transformar sua producao agricola?
            </h2>
            <p className="mt-4 text-lg text-[var(--secondary-foreground)]">
              Agende uma demonstracao gratuita e descubra como o AgroInsight pode 
              aumentar sua produtividade e reduzir custos.
            </p>
            
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={onGetDemo}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--foreground)] text-[var(--background)] font-medium rounded-lg hover:bg-[var(--foreground)]/90 transition-colors"
              >
                Agendar Demo Gratuita
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 border border-[var(--border)] text-[var(--foreground)] font-medium rounded-lg hover:bg-[var(--secondary)] transition-colors"
              >
                Falar com Especialista
              </a>
            </div>

            <p className="mt-6 text-sm text-[var(--muted-foreground)]">
              Sem compromisso. Sem cartao de credito. Comece em 5 minutos.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
