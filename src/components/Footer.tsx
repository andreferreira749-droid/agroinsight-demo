import { Leaf } from 'lucide-react'

const footerLinks = {
  Produto: ['Recursos', 'Precos', 'Integracao', 'API'],
  Empresa: ['Sobre', 'Blog', 'Carreiras', 'Imprensa'],
  Suporte: ['Central de Ajuda', 'Contato', 'Status', 'Documentacao'],
  Legal: ['Privacidade', 'Termos', 'LGPD', 'Cookies'],
}

export default function Footer() {
  return (
    <footer id="contact" className="bg-[var(--card)] border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Logo and description */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[var(--primary)] rounded-lg flex items-center justify-center">
                <Leaf className="w-5 h-5 text-[var(--primary-foreground)]" />
              </div>
              <span className="text-lg font-bold text-[var(--foreground)]">AgroInsight</span>
            </div>
            <p className="text-sm text-[var(--muted-foreground)]">
              Inteligencia artificial para agricultura de precisao.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-sm font-semibold text-[var(--foreground)] mb-3">
                {category}
              </h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[var(--muted-foreground)]">
            2024 AgroInsight AI. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)]">
              LinkedIn
            </a>
            <a href="#" className="text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)]">
              Instagram
            </a>
            <a href="#" className="text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)]">
              YouTube
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
