import { Mail, MessageSquare, Phone } from 'lucide-react'
import Logo from './Logo'
import { brand, contacts, navLinks } from '../data/site'

const iconBtn =
  'w-10 h-10 bg-ink flex items-center justify-center text-surface hover:bg-ink-2 transition-colors btn-cut-sm'

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-line mt-8">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 lg:px-10 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          <div className="md:col-span-4 flex flex-col gap-4">
            <div className="flex items-center gap-3 text-ink">
              <Logo className="w-9 h-9" />
              <span className="text-[11px] tracking-[0.22em] font-semibold">{brand.name}</span>
            </div>
            <p className="text-ink-2 text-sm leading-relaxed max-w-[300px]">
              {brand.tagline}. Обследование основания, подбор системы, устройство под ключ и
              гарантийное сопровождение.
            </p>
          </div>

          <nav className="md:col-span-3 flex flex-col gap-3">
            <span className="text-ink-3 text-[10px] tracking-[0.2em] uppercase mb-1">Разделы</span>
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-ink-2 hover:text-ink text-sm transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="md:col-span-5 flex flex-col gap-4">
            <span className="text-ink-3 text-[10px] tracking-[0.2em] uppercase mb-1">Контакты</span>

            <a
              href={contacts.phoneHref}
              className="text-ink text-2xl md:text-3xl font-medium tracking-[-0.03em] hover:text-ink-2 transition-colors"
            >
              {contacts.phone}
            </a>

            <a
              href={contacts.emailHref}
              className="text-ink-2 hover:text-ink text-sm transition-colors"
            >
              {contacts.email}
            </a>

            <span className="text-ink-2 text-sm">{contacts.geo}</span>
            <span className="text-ink-2 text-sm">{contacts.schedule}</span>

            <div className="flex items-center gap-3 mt-3">
              <a href={contacts.phoneHref} aria-label="Позвонить" className={iconBtn}>
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={contacts.max}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Написать в МАКС"
                className={iconBtn}
              >
                <MessageSquare className="w-4 h-4" />
              </a>
              <a href={contacts.emailHref} aria-label="Написать на почту" className={iconBtn}>
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-line flex flex-col md:flex-row gap-2 md:items-center md:justify-between">
          <span className="text-ink-3 text-xs">
            © {new Date().getFullYear()} {brand.name}. Устройство промышленных полимерных полов.
          </span>
          <span className="text-ink-3 text-xs">
            Информация на сайте не является публичной офертой.
          </span>
        </div>
      </div>
    </footer>
  )
}
