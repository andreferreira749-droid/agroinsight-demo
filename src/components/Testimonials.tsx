import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Carlos Mendes',
    role: 'Produtor de Soja, MT',
    content: 'O AgroInsight revolucionou a gestao da minha fazenda. A previsao climatica me ajudou a economizar mais de R$ 200 mil em uma safra.',
    rating: 5,
  },
  {
    name: 'Marina Costa',
    role: 'Agronomia, Grupo AgroBrasil',
    content: 'A inteligencia artificial do sistema detectou uma praga 2 semanas antes do que conseguiriamos manualmente. Salvou toda a plantacao.',
    rating: 5,
  },
  {
    name: 'Roberto Silva',
    role: 'Diretor, CooperVerde',
    content: 'Implementamos em 50 fazendas associadas. A produtividade media aumentou 35% no primeiro ano. Resultado impressionante.',
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-[var(--card)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-[var(--primary)] text-sm font-medium">Depoimentos</span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-[var(--foreground)] text-balance">
            O que nossos clientes dizem
          </h2>
          <p className="mt-4 text-lg text-[var(--secondary-foreground)]">
            Produtores de todo o Brasil ja transformaram suas operacoes com o AgroInsight.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-[var(--background)] border border-[var(--border)] rounded-xl p-6"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[var(--primary)] text-[var(--primary)]" />
                ))}
              </div>
              <p className="text-[var(--foreground)] mb-6 leading-relaxed">
                {`"${testimonial.content}"`}
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[var(--primary)]/10 rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-[var(--primary)]">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-[var(--foreground)]">{testimonial.name}</p>
                  <p className="text-sm text-[var(--muted-foreground)]">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
