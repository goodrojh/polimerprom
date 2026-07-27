import { useState } from 'react'
import { Plus } from 'lucide-react'
import { faq } from '../data/site'
import Section from './Section'
import Reveal from './Reveal'

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <Section
      id="faq"
      eyebrow="Вопросы с объекта"
      title={
        <>
          Отвечаем так же,
          <br className="hidden md:block" /> как главному инженеру
        </>
      }
      lead="Без маркетинга: где полимерный пол работает, где он не нужен и что именно ломается, если нарушить технологию."
    >
      <div className="border-t border-line max-w-[980px]">
        {faq.map((f, i) => {
          const isOpen = open === i
          return (
            <Reveal key={f.q} delay={0.02 * i} className="border-b border-line">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="w-full py-6 md:py-7 flex items-start justify-between gap-6 text-left group"
              >
                <h3 className="text-ink text-lg md:text-xl font-medium tracking-[-0.025em] leading-snug">
                  {f.q}
                </h3>
                <span
                  className={`w-9 h-9 shrink-0 flex items-center justify-center btn-cut-sm transition-all duration-300 ${
                    isOpen
                      ? 'bg-ink text-surface rotate-45'
                      : 'bg-surface text-ink-2 group-hover:bg-line'
                  }`}
                >
                  <Plus className="w-4 h-4" />
                </span>
              </button>

              <div
                className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                  isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                }`}
              >
                <div className="overflow-hidden">
                  <p className="text-ink-2 text-[15px] md:text-base leading-relaxed pb-7 max-w-[800px]">
                    {f.a}
                  </p>
                </div>
              </div>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
