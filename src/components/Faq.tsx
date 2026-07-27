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
      eyebrow="Вопросы, которые задают на объекте"
      title={
        <>
          Отвечаем так же,
          <br className="hidden md:block" /> как отвечаем главному инженеру
        </>
      }
      lead="Без маркетинга: где полимерный пол работает, где он не нужен и что именно ломается, если нарушить технологию."
    >
      <div className="border-t border-white/10 max-w-[1000px]">
        {faq.map((f, i) => {
          const isOpen = open === i
          return (
            <Reveal key={f.q} delay={0.02 * i} className="border-b border-white/10">
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="w-full py-7 md:py-8 flex items-start justify-between gap-6 text-left group"
              >
                <h3 className="text-white text-lg md:text-2xl tracking-[-0.03em] leading-snug">
                  {f.q}
                </h3>
                <span
                  className={`w-9 h-9 shrink-0 flex items-center justify-center btn-cut-sm transition-all duration-300 ${
                    isOpen
                      ? 'bg-white text-black rotate-45'
                      : 'bg-white/[0.08] text-white/70 group-hover:bg-white/15'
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
                  <p className="text-white/60 text-sm md:text-base leading-relaxed pb-8 max-w-[820px]">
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
