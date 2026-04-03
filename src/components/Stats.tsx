import { motion } from 'framer-motion'

const stats = [
  {
    value: '40%',
    label: 'aumento na produtividade',
    description: 'em media nos primeiros 6 meses',
  },
  {
    value: '30%',
    label: 'reducao de custos',
    description: 'com insumos e irrigacao',
  },
  {
    value: '95%',
    label: 'precisao nas previsoes',
    description: 'de condicoes climaticas',
  },
  {
    value: '2.5k+',
    label: 'fazendas atendidas',
    description: 'em todo o Brasil',
  },
]

export default function Stats() {
  return (
    <section className="py-20 border-y border-[var(--border)] bg-[var(--card)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center lg:text-left"
            >
              <p className="text-3xl sm:text-4xl font-bold text-[var(--primary)]">
                {stat.value}
              </p>
              <p className="mt-2 text-[var(--foreground)] font-medium">
                {stat.label}
              </p>
              <p className="text-sm text-[var(--muted-foreground)]">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
