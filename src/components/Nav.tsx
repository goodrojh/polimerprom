import { useState } from 'react'
import { Menu, Phone, X } from 'lucide-react'
import Logo from './Logo'
import { brand, contacts, navLinks } from '../data/site'

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <header className="sticky top-0 z-40 bg-bg/90 backdrop-blur-md border-b border-line">
        <div className="max-w-[1400px] mx-auto px-4 md:px-6 lg:px-10 h-[68px] md:h-20 flex items-center justify-between gap-6">
          <a href="#top" className="flex items-center gap-3 text-ink shrink-0">
            <Logo className="w-8 h-8 md:w-9 md:h-9" />
            <span className="text-[11px] md:text-xs tracking-[0.22em] font-semibold">
              {brand.name}
            </span>
          </a>

          <nav className="hidden xl:flex items-center gap-8">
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

          <div className="flex items-center gap-2.5">
            <a
              href={contacts.phoneHref}
              className="hidden sm:block px-5 py-2.5 text-ink text-sm font-medium btn-cut-border"
            >
              <span>{contacts.phone}</span>
            </a>

            <a
              href="#contact"
              className="hidden md:block px-5 py-2.5 bg-ink text-surface text-sm font-medium hover:bg-ink-2 btn-cut transition-colors"
            >
              Вызвать замерщика
            </a>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Открыть меню"
              className="xl:hidden w-10 h-10 bg-ink flex items-center justify-center text-surface btn-cut-sm"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          className="fixed inset-0 z-50 bg-bg anim-fade overflow-y-auto"
          style={{ animationDelay: '0s', animationDuration: '0.25s' }}
        >
          <div className="h-[68px] px-4 flex items-center justify-between border-b border-line">
            <span className="text-ink text-[11px] tracking-[0.22em] font-semibold">
              {brand.name}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Закрыть меню"
              className="w-10 h-10 bg-ink flex items-center justify-center text-surface btn-cut-sm"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="px-4 py-8 flex flex-col">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-ink text-2xl font-medium py-4 border-b border-line"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="px-4 pb-10 flex flex-col gap-3">
            <a
              href={contacts.phoneHref}
              className="w-full py-4 bg-ink text-surface flex items-center justify-center gap-2 btn-cut"
            >
              <Phone className="w-4 h-4" />
              <span className="text-sm font-medium">{contacts.phone}</span>
            </a>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="w-full py-4 text-ink text-sm font-medium text-center btn-cut-border"
            >
              <span>Вызвать замерщика</span>
            </a>
          </div>
        </div>
      )}
    </>
  )
}
