import { useState } from 'react'
import { Menu, Phone, X } from 'lucide-react'
import Logo from './Logo'
import { brand, contacts, navLinks } from '../data/site'

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <nav className="relative z-20 flex items-start justify-between px-6 md:px-10 pt-6 md:pt-8">
        <a href="#top" className="anim-stagger flex flex-col" style={{ animationDelay: '0.1s' }}>
          <Logo className="w-14 h-14 md:w-16 md:h-16" />
          <span className="text-white text-[10px] md:text-xs tracking-[0.34em] mt-1 font-light">
            {brand.spaced}
          </span>
        </a>

        <div
          className="anim-stagger flex items-center gap-3"
          style={{ animationDelay: '0.2s' }}
        >
          <div className="hidden xl:flex items-center gap-7 mr-4">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-white/70 hover:text-white text-sm transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>

          <a
            href={contacts.phoneHref}
            className="hidden md:block px-5 py-2.5 text-white text-sm hover:bg-white/10 btn-cut-border"
          >
            <span>{contacts.phone}</span>
          </a>

          <a
            href="#contact"
            className="hidden md:block px-5 py-2.5 bg-white text-black text-sm hover:bg-white/90 btn-cut transition-colors"
          >
            Вызвать замерщика
          </a>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Открыть меню"
            className="xl:hidden w-11 h-11 bg-white flex items-center justify-center text-black btn-cut-sm"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </nav>

      {open && (
        <div
          className="fixed inset-0 z-50 bg-black anim-fade overflow-y-auto"
          style={{ animationDelay: '0s', animationDuration: '0.3s' }}
        >
          <div className="flex items-center justify-between px-6 pt-6">
            <span className="text-white text-[10px] tracking-[0.34em] font-light">
              {brand.spaced}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Закрыть меню"
              className="w-11 h-11 bg-white flex items-center justify-center text-black btn-cut-sm"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="px-6 mt-12 flex flex-col gap-6">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-white text-3xl tracking-[-0.03em]"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="px-6 mt-14 flex flex-col gap-3">
            <a
              href={contacts.phoneHref}
              className="w-full py-4 bg-white text-black flex items-center justify-center gap-2 btn-cut"
            >
              <Phone className="w-4 h-4" />
              <span className="text-sm font-medium">{contacts.phone}</span>
            </a>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="w-full py-4 text-white text-sm text-center btn-cut-border"
            >
              <span>Вызвать замерщика</span>
            </a>
          </div>
        </div>
      )}
    </>
  )
}
