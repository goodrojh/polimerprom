import { useEffect, useMemo, useState } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import { categories, objects, type WorkObject } from '../data/site'
import Section from './Section'
import Reveal from './Reveal'
import { asset } from '../lib/assets'

function Meta({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-ink-3 text-[10px] tracking-[0.2em] uppercase">{k}</span>
      <span className="text-ink text-sm font-medium">{v}</span>
    </div>
  )
}

function Detail({ item, onClose }: { item: WorkObject; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 bg-ink/50 backdrop-blur-sm anim-fade overflow-y-auto p-3 md:p-8"
      style={{ animationDelay: '0s', animationDuration: '0.25s' }}
      onClick={onClose}
    >
      <div
        className="max-w-[1080px] mx-auto bg-surface border border-line cut-media"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <img
            src={asset(item.image)}
            alt={`${item.title} — ${item.place}`}
            className="w-full aspect-[3/2] md:aspect-[16/7] object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть"
            className="absolute top-4 right-4 w-11 h-11 bg-surface flex items-center justify-center text-ink btn-cut-sm"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-7 md:p-12 flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <span className="text-ink-3 text-[11px] tracking-[0.2em] uppercase">{item.place}</span>
            <h3 className="text-ink text-2xl md:text-4xl font-medium tracking-[-0.035em] leading-tight">
              {item.title}
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-6 border-y border-line">
            <Meta k="Площадь" v={item.area} />
            <Meta k="Система" v={item.system} />
            <Meta k="Толщина" v={item.thickness} />
            <Meta k="Срок работ" v={item.term} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <div className="flex flex-col gap-3">
              <span className="text-ink-3 text-[10px] tracking-[0.2em] uppercase">Задача</span>
              <p className="text-ink-2 text-[15px] md:text-base leading-relaxed">{item.task}</p>
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-ink-3 text-[10px] tracking-[0.2em] uppercase">Что сделали</span>
              <p className="text-ink text-[15px] md:text-base leading-relaxed">{item.result}</p>
            </div>
          </div>

          <a
            href="#contact"
            onClick={onClose}
            className="self-start px-7 py-3.5 bg-ink text-surface text-sm font-medium hover:bg-ink-2 transition-colors btn-cut"
          >
            Хочу такой же пол на своём объекте
          </a>
        </div>
      </div>
    </div>
  )
}

export default function Portfolio() {
  const [active, setActive] = useState('all')
  const [open, setOpen] = useState<WorkObject | null>(null)

  const shown = useMemo(
    () => (active === 'all' ? objects : objects.filter((o) => o.category === active)),
    [active],
  )

  return (
    <Section
      id="portfolio"
      eyebrow={`Портфолио · ${objects.length} объектов`}
      title={
        <>
          Склады, цеха, пищевые
          <br className="hidden md:block" /> производства и паркинги
        </>
      }
      lead="У каждого типа объекта своя нагрузка, своя химия и свои требования надзора. Вот как это выглядит в работе."
    >
      <Reveal className="flex flex-wrap gap-2 mb-10">
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setActive(c.id)}
            className={`btn-cut-sm px-4 py-2.5 text-[13px] md:text-sm transition-colors ${
              active === c.id
                ? 'bg-ink text-surface'
                : 'bg-surface text-ink-2 hover:text-ink hover:bg-line'
            }`}
          >
            {c.label}
          </button>
        ))}
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-6">
        {shown.map((o, i) => (
          <Reveal key={o.id} delay={0.05 * (i % 3)}>
            <button
              type="button"
              onClick={() => setOpen(o)}
              className="group w-full h-full text-left cut-card border border-line bg-surface overflow-hidden hover:border-ink-3 transition-colors"
            >
              <div className="overflow-hidden">
                <img
                  src={asset(o.image)}
                  alt={`${o.title} — ${o.place}`}
                  loading="lazy"
                  className="w-full aspect-[3/2] object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>

              <div className="p-6 md:p-7 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-ink-3 text-[10px] tracking-[0.2em] uppercase">
                    {o.place}
                  </span>
                  <span className="text-ink-2 text-[11px] font-medium">{o.area}</span>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-ink text-lg md:text-xl font-medium tracking-[-0.025em] leading-snug">
                    {o.title}
                  </h3>
                  <ArrowUpRight className="w-5 h-5 shrink-0 text-ink-3 group-hover:text-ink group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>

                <p className="text-ink-2 text-sm">
                  {o.system} · {o.thickness}
                </p>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      {open && <Detail item={open} onClose={() => setOpen(null)} />}
    </Section>
  )
}
