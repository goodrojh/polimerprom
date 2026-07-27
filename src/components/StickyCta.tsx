import { useEffect, useState } from 'react'
import { MessageSquare, Phone } from 'lucide-react'
import { contacts } from '../data/site'

/**
 * Появляется после первого экрана. На мобильном — широкая панель под пальцем,
 * на десктопе — компактные иконки, чтобы не перекрывать контент.
 */
export default function StickyCta() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.9)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!show) return null

  return (
    <div className="fixed bottom-3 left-3 right-3 z-40 md:left-auto md:right-5 md:bottom-5 md:w-auto anim-fade">
      <div className="flex gap-2.5 md:flex-col">
        <a
          href={contacts.phoneHref}
          aria-label={`Позвонить: ${contacts.phone}`}
          className="btn-cut flex-1 md:flex-none md:w-12 md:h-12 px-5 py-3.5 md:p-0 bg-white text-black text-sm font-medium flex items-center justify-center gap-2 hover:bg-white/90 transition-colors shadow-[0_8px_30px_rgba(0,0,0,0.55)]"
        >
          <Phone className="w-4 h-4" />
          <span className="md:hidden">Позвонить</span>
        </a>

        <a
          href={contacts.max}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Написать в МАКС"
          className="btn-cut-border flex-1 md:flex-none md:w-12 md:h-12 px-5 py-3.5 md:p-0 text-white text-sm flex items-center justify-center hover:bg-white/10 transition-colors"
        >
          <span className="flex items-center justify-center gap-2">
            <MessageSquare className="w-4 h-4" />
            <span className="md:hidden">МАКС</span>
          </span>
        </a>
      </div>
    </div>
  )
}
