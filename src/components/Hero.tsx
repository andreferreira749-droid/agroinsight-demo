import { motion } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'

interface HeroProps {
  onExploreDemo: () => void
  onGetDemo: () => void
}

export default function Hero({ onExploreDemo, onGetDemo }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary)]/10 via-transparent to-transparent" />
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-[var(--primary)]/20 rounded-full blur-[150px]" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-[var(--primary)]/10 border border-[var(--primary)]/20 rounded-full text-[var(--primary)] text-sm mb-6"
            >
              <span className="w-2 h-2 bg-[var(--primary)] rounded-full animate-pulse" />
              Inteligencia Artificial para o Agro
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[var(--foreground)] leading-tight text-balance">
              Transforme sua{' '}
              <span className="text-[var(--primary)]">lavoura</span> com
              dados inteligentes.
            </h1>

            <p className="mt-6 text-lg text-[var(--secondary-foreground)] max-w-xl leading-relaxed">
              O AgroInsight AI utiliza inteligencia artificial para otimizar suas culturas, 
              prever impactos climaticos e aumentar a produtividade da sua fazenda em ate 40%.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                onClick={onGetDemo}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--foreground)] text-[var(--background)] font-medium rounded-lg hover:bg-[var(--foreground)]/90 transition-colors"
              >
                Solicitar Demo
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={onExploreDemo}
                className="inline-flex items-center gap-2 px-6 py-3 border border-[var(--border)] text-[var(--foreground)] font-medium rounded-lg hover:bg-[var(--secondary)] transition-colors"
              >
                <Play className="w-4 h-4" />
                Explorar Produto
              </button>
            </div>

            {/* Trust badges */}
            <div className="mt-12 pt-8 border-t border-[var(--border)]">
              <p className="text-sm text-[var(--muted-foreground)] mb-4">
                Utilizado por produtores em todo o Brasil
              </p>
              <div className="flex flex-wrap items-center gap-6">
                {['Fazenda Aurora', 'Grupo Agro+', 'CooperVerde', 'SojaBras'].map((name) => (
                  <span
                    key={name}
                    className="text-sm font-medium text-[var(--muted-foreground)]"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right content - Dashboard preview */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative"
          >
            <div className="relative bg-[var(--card)] rounded-2xl border border-[var(--border)] p-4 shadow-2xl">
              {/* Mini dashboard preview */}
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-center justify-between pb-4 border-b border-[var(--border)]">
                  <span className="text-sm font-medium text-[var(--foreground)]">Painel de Controle</span>
                  <span className="text-xs text-[var(--primary)]">Ao vivo</span>
                </div>

                {/* Stats grid */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-[var(--secondary)] rounded-lg p-3">
                    <p className="text-xs text-[var(--muted-foreground)]">Produtividade</p>
                    <p className="text-2xl font-bold text-[var(--primary)]">+32%</p>
                  </div>
                  <div className="bg-[var(--secondary)] rounded-lg p-3">
                    <p className="text-xs text-[var(--muted-foreground)]">Economia</p>
                    <p className="text-2xl font-bold text-[var(--foreground)]">R$ 45k</p>
                  </div>
                </div>

                {/* Chart placeholder */}
                <div className="bg-[var(--secondary)] rounded-lg p-4">
                  <div className="flex items-end justify-between h-24 gap-2">
                    {[40, 65, 45, 80, 55, 90, 70].map((height, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${height}%` }}
                        transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                        className="flex-1 bg-[var(--primary)] rounded-t"
                      />
                    ))}
                  </div>
                  <p className="text-xs text-[var(--muted-foreground)] mt-3">Producao semanal</p>
                </div>

                {/* Alert */}
                <div className="flex items-center gap-3 bg-[var(--primary)]/10 border border-[var(--primary)]/20 rounded-lg p-3">
                  <div className="w-2 h-2 bg-[var(--primary)] rounded-full animate-pulse" />
                  <p className="text-xs text-[var(--foreground)]">
                    IA detectou condicoes ideais para plantio
                  </p>
                </div>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[var(--primary)]/20 rounded-full blur-xl" />
            <div className="absolute -top-4 -left-4 w-16 h-16 bg-[var(--primary)]/10 rounded-full blur-lg" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
