import { motion } from 'framer-motion'
import { Brain, Cloud, BarChart3, Leaf, Bell, Shield } from 'lucide-react'

const features = [
  {
    icon: Brain,
    title: 'Inteligencia Artificial',
    description: 'Algoritmos avancados que aprendem com seus dados para otimizar decisoes agricolas em tempo real.',
  },
  {
    icon: Cloud,
    title: 'Previsao Climatica',
    description: 'Previsoes precisas e personalizadas para sua regiao, com alertas antecipados de eventos extremos.',
  },
  {
    icon: BarChart3,
    title: 'Analise de Dados',
    description: 'Dashboards intuitivos com insights acionaveis sobre produtividade, custos e oportunidades.',
  },
  {
    icon: Leaf,
    title: 'Manejo Sustentavel',
    description: 'Recomendacoes para uso eficiente de recursos, reduzindo impacto ambiental e custos.',
  },
  {
    icon: Bell,
    title: 'Alertas Inteligentes',
    description: 'Notificacoes em tempo real sobre pragas, doencas e condicoes ideais de plantio.',
  },
  {
    icon: Shield,
    title: 'Dados Seguros',
    description: 'Seus dados protegidos com criptografia de ponta e compliance com LGPD.',
  },
]

export default function Features() {
  return (
    <section id="features" className="py-24 bg-[var(--background)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-[var(--primary)] text-sm font-medium">Recursos</span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-[var(--foreground)] text-balance">
            Tecnologia de ponta para o campo
          </h2>
          <p className="mt-4 text-lg text-[var(--secondary-foreground)]">
            Ferramentas poderosas que transformam dados em decisoes lucrativas para sua propriedade.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-6 bg-[var(--card)] border border-[var(--border)] rounded-xl hover:border-[var(--primary)]/50 transition-colors"
            >
              <div className="w-12 h-12 bg-[var(--primary)]/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[var(--primary)]/20 transition-colors">
                <feature.icon className="w-6 h-6 text-[var(--primary)]" />
              </div>
              <h3 className="text-lg font-semibold text-[var(--foreground)] mb-2">
                {feature.title}
              </h3>
              <p className="text-[var(--secondary-foreground)] leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
