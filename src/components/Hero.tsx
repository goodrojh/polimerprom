import { ArrowRight, Mail, MessageSquare, Phone } from 'lucide-react'
import Nav from './Nav'
import { contacts } from '../data/site'
import { asset } from '../lib/assets'

export default function Hero() {
  return (
    <div id="top" className="h-[100svh] w-full bg-black p-3 md:p-4 font-inter">
      <div className="w-full h-full rounded-2xl flex flex-col overflow-hidden relative bg-black">
        <video
          src={asset('video/hero.mp4')}
          poster={asset('img/hero-warehouse.webp')}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover anim-fade"
          style={{ animationDelay: '0.2s' }}
        />

        {/* Затемнение: видео светлое, белый текст без него не читается */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/30 to-black/85" />

        <Nav />

        <div className="relative z-10 flex-1 flex flex-col justify-between px-6 md:px-10 pb-8 md:pb-10 overflow-hidden">
          <div className="flex-1 flex items-center relative">
            <div
              className="anim-stagger hidden lg:flex flex-col gap-6 absolute left-0 top-[18%]"
              style={{ animationDelay: '0.4s' }}
            >
              <p className="text-white/80 text-base leading-relaxed max-w-[220px]">
                Обследуем основание
                <br />
                и считаем смету
                <br />
                за 24 часа
              </p>

              <div className="flex flex-col gap-2 mt-4">
                <div className="flex items-center gap-1">
                  <span className="w-4 h-4 rounded-full border border-white/40" />
                  <span className="w-4 h-4 rounded-full border border-white/40" />
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-white/70 text-xs">
                    Выезд замерщика
                    <br />
                    бесплатно
                  </span>
                  <span className="text-white/50 text-xs">01</span>
                </div>
              </div>
            </div>

            <div className="anim-stagger w-full text-center" style={{ animationDelay: '0.5s' }}>
              <h1
                className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-normal leading-[1.1] tracking-[-0.04em]"
                style={{ textShadow: '0 2px 12px rgba(0,0,0,0.25)' }}
              >
                Промышленный пол,
                <br />
                который переживёт
                <br />
                ваше оборудование
              </h1>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center mt-8">
            <div
              className="anim-stagger flex items-center justify-center md:justify-end"
              style={{ animationDelay: '0.7s' }}
            >
              <p className="text-white text-sm leading-relaxed max-w-[260px] text-center md:text-left md:ml-auto">
                Эпоксид, полиуретан и ПУ-цемент для складов, пищевых цехов, фармы и паркингов.
                От 450 ₽/м².
              </p>
            </div>

            <div
              className="anim-stagger flex flex-col items-center gap-8 md:gap-24"
              style={{ animationDelay: '0.85s' }}
            >
              <span className="text-white text-2xl md:text-3xl font-medium">Гарантия 5 лет</span>

              <a
                href="#calc"
                className="w-full max-w-[280px] py-3.5 bg-white flex items-center justify-center gap-2 text-black hover:bg-white/90 transition-colors group btn-cut"
              >
                <span className="text-sm font-medium">Рассчитать стоимость</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            <div
              className="anim-stagger flex items-center justify-center md:justify-end gap-3"
              style={{ animationDelay: '1s' }}
            >
              <a
                href={contacts.phoneHref}
                aria-label="Позвонить"
                className="w-10 h-10 bg-white flex items-center justify-center text-black hover:bg-white/90 transition-colors btn-cut-sm"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href={contacts.max}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Написать в МАКС"
                className="w-10 h-10 bg-white flex items-center justify-center text-black hover:bg-white/90 transition-colors btn-cut-sm"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
              <a
                href={contacts.emailHref}
                aria-label="Написать на почту"
                className="w-10 h-10 bg-white flex items-center justify-center text-black hover:bg-white/90 transition-colors btn-cut-sm"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
