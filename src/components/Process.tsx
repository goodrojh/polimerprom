import { process } from '../data/site'
import Section from './Section'
import Reveal from './Reveal'
import { asset } from '../lib/assets'

const shots = [
  {
    src: '/img/tech-shotblast.webp',
    title: 'Дробеструйная обработка',
    text: 'Снимаем цементное молочко и открываем поры бетона.',
  },
  {
    src: '/img/tech-pour.webp',
    title: 'Заливка наливного слоя',
    text: 'Ракля и игольчатый валик — из слоя выходит воздух.',
  },
  {
    src: '/img/tech-macro.webp',
    title: 'Срез покрытия',
    text: 'Грунт, наполненное тело с кварцем и финишный слой.',
  },
  {
    src: '/img/tech-marking.webp',
    title: 'Швы и разметка',
    text: 'Швы повторяются по покрытию и герметизируются.',
  },
]

export default function Process() {
  return (
    <Section
      id="process"
      eyebrow="Технология"
      title={
        <>
          Семь этапов, из которых
          <br className="hidden md:block" /> нельзя пропустить ни одного
        </>
      }
      lead="Полимерный пол на 70 % состоит из подготовки. Подрядчики с ценой вдвое ниже рынка экономят именно на ней — и это видно на объекте через полгода."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 md:gap-6 mb-14 md:mb-20">
        {shots.map((s, i) => (
          <Reveal key={s.src} delay={0.05 * i} className="flex flex-col gap-4">
            <div className="cut-card overflow-hidden border border-line bg-surface">
              <img
                src={asset(s.src)}
                alt={s.title}
                loading="lazy"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <h3 className="text-ink text-base font-medium tracking-[-0.02em]">{s.title}</h3>
              <p className="text-ink-2 text-sm leading-relaxed">{s.text}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="border-t border-line">
        {process.map((p, i) => (
          <Reveal
            key={p.n}
            delay={0.03 * i}
            className="border-b border-line py-7 md:py-8 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline"
          >
            <span className="md:col-span-1 text-ink-3 text-xs tracking-[0.2em]">{p.n}</span>

            <h3 className="md:col-span-4 text-ink text-xl md:text-2xl font-medium tracking-[-0.03em] leading-tight">
              {p.title}
            </h3>

            <p className="md:col-span-5 text-ink-2 text-[15px] md:text-base leading-relaxed">
              {p.text}
            </p>

            <span className="md:col-span-2 text-ink-3 text-[13px] md:text-right">{p.meta}</span>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
