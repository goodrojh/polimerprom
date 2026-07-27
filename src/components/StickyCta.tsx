import { useEffect, useState } from 'react'
import { MessageSquare, Phone } from 'lucide-react'
import { contacts } from '../data/site'

/**
 * Только для мобильных: на десктопе телефон и так закреплён в шапке,
 * второй плавающий блок там лишний и перекрывает контент.
 */
export default function StickyCta() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!show) return null

  return (
    <div className="md:hidden fixed bottom-3 left-3 right-3 z-40 flex gap-2.5 anim-fade">
      <a
        href={contacts.phoneHref}
        className="btn-cut flex-1 px-5 py-3.5 bg-ink text-surface text-sm font-medium flex items-center justify-center gap-2 shadow-[0_8px_28px_rgba(22,24,28,0.25)]"
      >
        <Phone className="w-4 h-4" />
        Позвонить
      </a>

      <a
        href={contacts.max}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-cut-border flex-1 px-5 py-3.5 text-ink text-sm font-medium flex items-center justify-center"
      >
        <span className="flex items-center justify-center gap-2">
          <MessageSquare className="w-4 h-4" />
          МАКС
        </span>
      </a>
    </div>
  )
}
