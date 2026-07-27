import { process } from '../data/site'
import Section from './Section'
import Reveal from './Reveal'
import { asset } from '../lib/assets'

const shots = [
  {
    src: '/img/tech-shotblast.webp',
    title: 'Дробеструйная обработка',
    text: 'Снимаем цементное молочко и открываем поры бетона. Слева — обработанная полоса, справа — исходное основание.',
  },
  {
    src: '/img/tech-pour.webp',
    title: 'Заливка наливного слоя',
    text: 'Состав распределяется раклей и прокатывается игольчатым валиком — так из слоя выходит воздух.',
  },
  {
    src: '/img/tech-macro.webp',
    title: 'Срез покрытия',
    text: 'Бетон, грунт, наполненное тело с кварцем и финишный слой. Толщина каждого слоя проверяется гребёнкой.',
  },
  {
    src: '/img/tech-marking.webp',
    title: 'Швы и разметка',
    text: 'Деформационные швы повторяются по покрытию и герметизируются эластичным составом, зоны размечаются.',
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
          <br className="hidden md:block" /> пропускать нельзя ни одного
        </>
      }
      lead="Полимерный пол на 70 % состоит из подготовки и на 30 % из заливки. Подрядчики, которые дают цену вдвое ниже рынка, экономят именно на первой части — и это видно на объекте через полгода."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 md:gap-6 mb-16 md:mb-24">
        {shots.map((s, i) => (
          <Reveal key={s.src} delay={0.05 * i} className="flex flex-col gap-4">
            <div className="cut-card overflow-hidden border border-white/12">
              <img
                src={asset(s.src)}
                alt={s.title}
                loading="lazy"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-white text-base tracking-[-0.02em]">{s.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{s.text}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="border-t border-white/10">
        {process.map((p, i) => (
          <Reveal
            key={p.n}
            delay={0.03 * i}
            className="group border-b border-white/10 py-8 md:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline hover:bg-white/[0.02] transition-colors"
          >
            <span className="md:col-span-1 text-white/30 text-xs tracking-[0.2em] group-hover:text-white/60 transition-colors">
              {p.n}
            </span>

            <h3 className="md:col-span-4 text-white text-xl md:text-2xl tracking-[-0.03em] leading-tight">
              {p.title}
            </h3>

            <p className="md:col-span-5 text-white/55 text-sm md:text-base leading-relaxed">
              {p.text}
            </p>

            <span className="md:col-span-2 text-white/70 text-xs md:text-right">{p.meta}</span>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
