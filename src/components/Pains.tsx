import { pains } from '../data/site'
import Section from './Section'
import Reveal from './Reveal'

export default function Pains() {
  return (
    <Section
      id="pains"
      eyebrow="Почему полы переделывают"
      title={
        <>
          Шесть причин, по которым
          <br className="hidden md:block" /> пол не доживает до гарантии
        </>
      }
      lead="Проблемы повторяются почти дословно — и почти всегда закладываются на этапе подготовки основания."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-px bg-line cut-media border border-line">
        {pains.map((p, i) => (
          <Reveal
            key={p.n}
            delay={0.05 * (i % 3)}
            className="bg-surface p-7 md:p-9 flex flex-col gap-4"
          >
            <div className="flex items-baseline justify-between">
              <span className="text-ink-3 text-xs tracking-[0.2em]">{p.n}</span>
              <span className="w-6 h-px bg-line" />
            </div>

            <h3 className="text-ink text-xl md:text-2xl font-medium tracking-[-0.03em]">
              {p.problem}
            </h3>

            <p className="text-ink-2 text-[15px] leading-relaxed">{p.text}</p>

            <div className="mt-auto pt-5 border-t border-line">
              <span className="text-ink-3 text-[10px] tracking-[0.2em] uppercase block mb-2">
                Как решаем
              </span>
              <p className="text-ink text-[15px] leading-relaxed">{p.fix}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
