import { pains } from '../data/site'
import Section from './Section'
import Reveal from './Reveal'

export default function Pains() {
  return (
    <Section
      id="pains"
      eyebrow="Почему полы приходится переделывать"
      title={
        <>
          Шесть причин, по которым
          <br className="hidden md:block" /> пол не доживает до гарантии
        </>
      }
      lead="Мы разбирали десятки чужих объектов. Проблемы повторяются почти дословно — и почти всегда закладываются не в день заливки, а на этапе подготовки основания."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-px bg-white/10 cut-media">
        {pains.map((p, i) => (
          <Reveal
            key={p.n}
            delay={0.05 * (i % 3)}
            className="bg-black p-7 md:p-9 flex flex-col gap-5 min-h-[320px]"
          >
            <div className="flex items-baseline justify-between">
              <span className="text-white/30 text-xs tracking-[0.2em]">{p.n}</span>
              <span className="w-6 h-px bg-white/20" />
            </div>

            <h3 className="text-white text-xl md:text-2xl tracking-[-0.03em]">{p.problem}</h3>

            <p className="text-white/55 text-sm leading-relaxed">{p.text}</p>

            <div className="mt-auto pt-5 border-t border-white/10">
              <span className="text-white/40 text-[10px] tracking-[0.2em] uppercase block mb-2">
                Как решаем
              </span>
              <p className="text-white/85 text-sm leading-relaxed">{p.fix}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
