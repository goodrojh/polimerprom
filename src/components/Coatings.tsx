import { ArrowRight } from 'lucide-react'
import { coatings } from '../data/site'
import { formatPrice } from '../lib/lead'
import Section from './Section'
import Reveal from './Reveal'

export default function Coatings() {
  return (
    <Section
      id="coatings"
      eyebrow="Системы покрытий"
      title={
        <>
          Шесть систем. Подбираем
          <br className="hidden md:block" /> под нагрузку, а не под бюджет
        </>
      }
      lead="Дешёвая система на тяжёлом участке — переделка через год. Дорогая там, где хватило бы пропитки, — выброшенные деньги."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-6">
        {coatings.map((c, i) => (
          <Reveal
            key={c.id}
            delay={0.05 * (i % 3)}
            className="cut-card border border-line bg-surface p-7 md:p-8 flex flex-col gap-6"
          >
            <div className="flex flex-col gap-2.5">
              <h3 className="text-ink text-xl md:text-2xl font-medium tracking-[-0.03em] leading-tight">
                {c.name}
              </h3>
              <p className="text-ink-2 text-[15px] leading-relaxed">{c.short}</p>
            </div>

            <dl className="flex flex-col gap-2.5">
              {[...c.spec, { k: 'Толщина', v: c.thickness }, { k: 'Ресурс', v: c.life }].map((s) => (
                <div key={s.k} className="flex items-baseline gap-3 text-[13px]">
                  <dt className="text-ink-3 shrink-0">{s.k}</dt>
                  <span className="flex-1 border-b border-dotted border-line translate-y-[-3px]" />
                  <dd className="text-ink text-right">{s.v}</dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-wrap gap-2">
              {c.for.map((f) => (
                <span key={f} className="btn-cut-sm bg-bg text-ink-2 text-[11px] px-2.5 py-1.5">
                  {f}
                </span>
              ))}
            </div>

            <div className="mt-auto pt-6 border-t border-line flex items-end justify-between gap-4">
              <div>
                <span className="text-ink-3 text-[10px] tracking-[0.2em] uppercase block mb-1">
                  Под ключ
                </span>
                <span className="text-ink text-2xl font-medium tracking-[-0.03em]">
                  {formatPrice(c.priceFrom)}–{formatPrice(c.priceTo)}
                  <span className="text-ink-3 text-sm font-normal ml-1.5">₽/м²</span>
                </span>
              </div>

              <a
                href="#calc"
                aria-label={`Рассчитать: ${c.name}`}
                className="w-10 h-10 shrink-0 bg-ink flex items-center justify-center text-surface hover:bg-ink-2 transition-colors btn-cut-sm group"
              >
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1} className="mt-8">
        <p className="text-ink-3 text-[13px] leading-relaxed max-w-[720px]">
          Цены за готовое покрытие с материалом и работой при площади от 500 м², включая подготовку
          основания. Точная стоимость — после обследования.
        </p>
      </Reveal>
    </Section>
  )
}
