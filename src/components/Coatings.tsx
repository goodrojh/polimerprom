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
          Шесть систем.
          <br className="hidden md:block" /> Подбираем под нагрузку, а не под бюджет
        </>
      }
      lead="Дешёвая система на тяжёлом участке — это переделка через год. Дорогая там, где хватило бы пропитки, — выброшенные деньги. На обследовании мы считаем реальную нагрузку и предлагаем минимально достаточное решение."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 md:gap-6">
        {coatings.map((c, i) => (
          <Reveal
            key={c.id}
            delay={0.05 * (i % 3)}
            className="cut-card border border-white/12 bg-white/[0.03] p-7 md:p-8 flex flex-col gap-6 hover:bg-white/[0.06] transition-colors"
          >
            <div className="flex flex-col gap-3">
              <h3 className="text-white text-xl md:text-2xl tracking-[-0.03em] leading-tight">
                {c.name}
              </h3>
              <p className="text-white/55 text-sm leading-relaxed">{c.short}</p>
            </div>

            <dl className="flex flex-col gap-2.5">
              {c.spec.map((s) => (
                <div key={s.k} className="flex items-baseline gap-3 text-xs">
                  <dt className="text-white/35 shrink-0">{s.k}</dt>
                  <span className="flex-1 border-b border-dotted border-white/15 translate-y-[-3px]" />
                  <dd className="text-white/80 text-right">{s.v}</dd>
                </div>
              ))}
              <div className="flex items-baseline gap-3 text-xs">
                <dt className="text-white/35 shrink-0">Толщина</dt>
                <span className="flex-1 border-b border-dotted border-white/15 translate-y-[-3px]" />
                <dd className="text-white/80 text-right">{c.thickness}</dd>
              </div>
              <div className="flex items-baseline gap-3 text-xs">
                <dt className="text-white/35 shrink-0">Ресурс</dt>
                <span className="flex-1 border-b border-dotted border-white/15 translate-y-[-3px]" />
                <dd className="text-white/80 text-right">{c.life}</dd>
              </div>
            </dl>

            <div className="flex flex-wrap gap-2">
              {c.for.map((f) => (
                <span
                  key={f}
                  className="btn-cut-sm bg-white/8 text-white/65 text-[11px] px-2.5 py-1.5"
                >
                  {f}
                </span>
              ))}
            </div>

            <div className="mt-auto pt-6 border-t border-white/10 flex items-end justify-between gap-4">
              <div>
                <span className="text-white/40 text-[10px] tracking-[0.2em] uppercase block mb-1">
                  Под ключ
                </span>
                <span className="text-white text-2xl tracking-[-0.03em]">
                  {formatPrice(c.priceFrom)}–{formatPrice(c.priceTo)}
                  <span className="text-white/50 text-sm ml-1.5">₽/м²</span>
                </span>
              </div>

              <a
                href="#calc"
                aria-label={`Рассчитать: ${c.name}`}
                className="w-10 h-10 shrink-0 bg-white flex items-center justify-center text-black hover:bg-white/90 transition-colors btn-cut-sm group"
              >
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1} className="mt-8">
        <p className="text-white/35 text-xs leading-relaxed max-w-[760px]">
          Цены указаны за готовое покрытие с материалом и работой при площади от 500 м², включая
          подготовку основания дробеструйной обработкой. Точная стоимость определяется после
          обследования: она зависит от состояния бетона, объёма ремонта и графика работ.
        </p>
      </Reveal>
    </Section>
  )
}
