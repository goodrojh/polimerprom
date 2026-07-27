import { Mail, MessageSquare, Phone } from 'lucide-react'
import Logo from './Logo'
import { brand, contacts, navLinks } from '../data/site'

export default function Footer() {
  return (
    <footer className="px-4 md:px-6 lg:px-10 pb-6">
      <div className="max-w-[1400px] mx-auto border-t border-white/10 pt-12 md:pt-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          <div className="md:col-span-4 flex flex-col gap-4">
            <Logo className="w-12 h-12" />
            <span className="text-white text-[10px] tracking-[0.34em] font-light">
              {brand.spaced}
            </span>
            <p className="text-white/45 text-sm leading-relaxed max-w-[280px] mt-2">
              {brand.tagline}. Обследование основания, подбор системы, устройство под ключ и
              гарантийное сопровождение.
            </p>
          </div>

          <nav className="md:col-span-3 flex flex-col gap-3">
            <span className="text-white/35 text-[10px] tracking-[0.2em] uppercase mb-1">
              Разделы
            </span>
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-white/60 hover:text-white text-sm transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="md:col-span-5 flex flex-col gap-4">
            <span className="text-white/35 text-[10px] tracking-[0.2em] uppercase mb-1">
              Контакты
            </span>

            <a
              href={contacts.phoneHref}
              className="text-white text-2xl md:text-3xl tracking-[-0.03em] hover:text-white/80 transition-colors"
            >
              {contacts.phone}
            </a>

            <a
              href={contacts.emailHref}
              className="text-white/60 hover:text-white text-sm transition-colors"
            >
              {contacts.email}
            </a>

            <span className="text-white/45 text-sm">{contacts.geo}</span>
            <span className="text-white/45 text-sm">{contacts.schedule}</span>

            <div className="flex items-center gap-3 mt-3">
              <a
                href={contacts.phoneHref}
                aria-label="Позвонить"
                className="w-10 h-10 bg-white flex items-center justify-center text-black hover:bg-white/90 transition-colors btn-cut-sm"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={contacts.max}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Написать в МАКС"
                className="w-10 h-10 bg-white flex items-center justify-center text-black hover:bg-white/90 transition-colors btn-cut-sm"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
              <a
                href={contacts.emailHref}
                aria-label="Написать на почту"
                className="w-10 h-10 bg-white flex items-center justify-center text-black hover:bg-white/90 transition-colors btn-cut-sm"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
          <span className="text-white/30 text-xs">
            © {new Date().getFullYear()} {brand.name}. Устройство промышленных полимерных полов.
          </span>
          <span className="text-white/30 text-xs">
            Информация на сайте не является публичной офертой.
          </span>
        </div>
      </div>
    </footer>
  )
}
