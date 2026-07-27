import { ArrowRight, Phone } from 'lucide-react'
import { contacts } from '../data/site'
import { asset } from '../lib/assets'

const facts = [
  { k: 'Гарантия', v: '5 лет по договору' },
  { k: 'Смета', v: 'за 24 часа, без доплат' },
  { k: 'График', v: 'без остановки производства' },
]

export default function Hero() {
  return (
    <section id="top" className="px-4 md:px-6 lg:px-10 pt-12 md:pt-20 pb-16 md:pb-24">
      <div className="max-w-[1400px] mx-auto flex flex-col gap-10 md:gap-14">
        <div className="anim-stagger flex flex-col gap-6" style={{ animationDelay: '0.1s' }}>
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 bg-ink-3 rounded-full" />
            <span className="text-ink-3 text-[11px] md:text-xs tracking-[0.24em] uppercase">
              Устройство полов под ключ
            </span>
          </div>

          <h1 className="text-ink text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-[1.03] tracking-[-0.04em]">
            Промышленный пол,
            <br className="hidden sm:block" /> который переживёт
            <br className="hidden sm:block" /> ваше оборудование
          </h1>
        </div>

        <div
          className="anim-stagger grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end"
          style={{ animationDelay: '0.25s' }}
        >
          <p className="lg:col-span-6 text-ink-2 text-base md:text-lg leading-relaxed max-w-[620px]">
            Эпоксидные, полиуретановые и полиуретан-цементные покрытия для складов, пищевых
            производств, цехов, паркингов и фармы. От 450 ₽/м² под ключ вместе с подготовкой
            основания.
          </p>

          <div className="lg:col-span-6 flex flex-col sm:flex-row gap-3 lg:justify-end">
            <a
              href="#calc"
              className="px-7 py-4 bg-ink text-surface text-sm font-medium flex items-center justify-center gap-2 hover:bg-ink-2 transition-colors group btn-cut"
            >
              <span>Рассчитать стоимость</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href={contacts.phoneHref}
              className="px-7 py-4 text-ink text-sm font-medium btn-cut-border"
            >
              <span className="flex items-center justify-center gap-2">
                <Phone className="w-4 h-4" />
                {contacts.phone}
              </span>
            </a>
          </div>
        </div>

        <div
          className="anim-fade cut-media overflow-hidden border border-line bg-surface"
          style={{ animationDelay: '0.4s' }}
        >
          <video
            src={asset('video/hero.mp4')}
            poster={asset('img/hero-warehouse.webp')}
            autoPlay
            loop
            muted
            playsInline
            className="w-full aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9] object-cover"
          />
        </div>

        <div
          className="anim-stagger grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-10"
          style={{ animationDelay: '0.5s' }}
        >
          {facts.map((f) => (
            <div key={f.k} className="flex flex-col gap-1.5 pt-5 border-t border-line">
              <span className="text-ink-3 text-[10px] tracking-[0.2em] uppercase">{f.k}</span>
              <span className="text-ink text-lg md:text-xl font-medium tracking-[-0.02em]">
                {f.v}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
