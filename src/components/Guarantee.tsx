import { Check } from 'lucide-react'
import { guarantees, stats } from '../data/site'
import Section from './Section'
import Reveal from './Reveal'
import { asset } from '../lib/assets'

export default function Guarantee() {
  return (
    <Section
      id="guarantee"
      eyebrow="Условия работы"
      title={
        <>
          Шесть обязательств,
          <br className="hidden md:block" /> которые попадают в договор
        </>
      }
      lead="Обещания на сайте ничего не стоят, пока они не стали пунктом договора. Всё перечисленное мы подписываем — включая неустойку за срыв срока."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Reveal className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-px bg-line cut-media border border-line">
          {guarantees.map((g) => (
            <div key={g.title} className="bg-surface p-7 md:p-8 flex flex-col gap-3.5">
              <span className="w-8 h-8 bg-ink flex items-center justify-center text-surface btn-cut-sm">
                <Check className="w-4 h-4" strokeWidth={2.5} />
              </span>
              <h3 className="text-ink text-lg font-medium tracking-[-0.02em] leading-snug">
                {g.title}
              </h3>
              <p className="text-ink-2 text-[15px] leading-relaxed">{g.text}</p>
            </div>
          ))}
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-5 flex flex-col gap-6">
          <div className="cut-media overflow-hidden border border-line bg-surface">
            <img
              src={asset('img/about-exterior.webp')}
              alt="Производственный корпус, на котором выполнялись работы"
              loading="lazy"
              className="w-full h-[240px] md:h-[320px] object-cover"
            />
          </div>

          <div className="grid grid-cols-2 gap-px bg-line cut-card border border-line flex-1">
            {stats.map((s) => (
              <div
                key={s.label}
                className="bg-surface p-6 md:p-7 flex flex-col justify-center gap-1.5"
              >
                <span className="text-ink text-3xl md:text-4xl font-medium tracking-[-0.04em] leading-none">
                  {s.value}
                  <span className="text-ink-3 text-sm font-normal ml-1.5 tracking-normal">
                    {s.unit}
                  </span>
                </span>
                <span className="text-ink-2 text-[13px] leading-snug">{s.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
