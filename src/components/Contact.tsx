import { useState } from 'react'
import { ArrowRight, Mail, MapPin, MessageSquare, Phone } from 'lucide-react'
import { contacts } from '../data/site'
import { sendLead } from '../lib/lead'
import Reveal from './Reveal'

const objectTypes = [
  'Склад / логистика',
  'Пищевое производство',
  'Фарма / электроника',
  'Цех / производство',
  'Паркинг / автосервис',
  'Другое',
]

export default function Contact() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [area, setArea] = useState('')
  const [type, setType] = useState(objectTypes[0])
  const [comment, setComment] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!phone.trim()) return
    setStatus('sending')
    try {
      await sendLead({ name, phone, area, object: type, comment, source: 'Вызов замерщика' })
      setStatus('done')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="px-4 md:px-6 lg:px-10 py-20 md:py-28">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <Reveal className="lg:col-span-6 flex flex-col justify-between gap-10 cut-media border border-white/12 bg-white/[0.03] p-8 md:p-12">
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 bg-white/40 rounded-full" />
                <span className="text-white/50 text-[11px] md:text-xs tracking-[0.28em] uppercase">
                  Бесплатное обследование
                </span>
              </div>

              <h2 className="text-white text-3xl sm:text-4xl md:text-5xl font-normal leading-[1.06] tracking-[-0.04em]">
                Приедем, замерим
                <br />
                и скажем правду
                <br />
                про ваш бетон
              </h2>

              <p className="text-white/60 text-sm md:text-base leading-relaxed max-w-[440px]">
                Влажность, прочность на отрыв, ровность, карта дефектов. Протокол остаётся у вас
                независимо от того, будете ли вы работать с нами. Если полимер вашему объекту не
                нужен — так и скажем.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <a
                href={contacts.phoneHref}
                className="group flex items-center gap-4 py-4 border-t border-white/10"
              >
                <Phone className="w-5 h-5 text-white/40 group-hover:text-white transition-colors" />
                <span className="text-white text-xl md:text-2xl tracking-[-0.03em]">
                  {contacts.phone}
                </span>
              </a>

              <a
                href={contacts.emailHref}
                className="group flex items-center gap-4 py-4 border-t border-white/10"
              >
                <Mail className="w-5 h-5 text-white/40 group-hover:text-white transition-colors" />
                <span className="text-white/85 text-base md:text-lg">{contacts.email}</span>
              </a>

              <div className="flex items-center gap-4 py-4 border-t border-white/10">
                <MapPin className="w-5 h-5 text-white/40" />
                <span className="text-white/60 text-sm">
                  {contacts.geo} · {contacts.schedule}
                </span>
              </div>

              <a
                href={contacts.max}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 w-full sm:w-auto sm:self-start px-7 py-3.5 text-white text-sm hover:bg-white/10 btn-cut-border transition-colors"
              >
                <span className="flex items-center justify-center gap-2">
                  <MessageSquare className="w-4 h-4" />
                  Написать в МАКС
                </span>
              </a>
            </div>
          </Reveal>

          <Reveal
            delay={0.1}
            className="lg:col-span-6 cut-media border border-white/20 bg-white/[0.06] p-8 md:p-12 flex flex-col justify-center"
          >
            {status === 'done' ? (
              <div className="h-full flex flex-col justify-center gap-5">
                <h3 className="text-white text-3xl tracking-[-0.03em]">Заявка сформирована</h3>
                <p className="text-white/60 text-base leading-relaxed">
                  Мы свяжемся в течение рабочего дня и согласуем дату выезда. Если письмо не
                  открылось автоматически — просто позвоните, это быстрее.
                </p>
                <a
                  href={contacts.phoneHref}
                  className="self-start px-7 py-3.5 bg-white text-black text-sm font-medium btn-cut"
                >
                  {contacts.phone}
                </a>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="flex flex-col gap-4">
                <h3 className="text-white text-2xl md:text-3xl tracking-[-0.03em] mb-2">
                  Вызвать замерщика
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Имя"
                    className="btn-cut-sm bg-white/[0.06] border border-white/12 px-4 py-4 text-white text-sm placeholder:text-white/30 outline-none focus:border-white/40 transition-colors"
                  />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Телефон *"
                    className="btn-cut-sm bg-white/[0.06] border border-white/12 px-4 py-4 text-white text-sm placeholder:text-white/30 outline-none focus:border-white/40 transition-colors"
                  />
                </div>

                <input
                  type="number"
                  min={0}
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  placeholder="Площадь, м²"
                  className="btn-cut-sm bg-white/[0.06] border border-white/12 px-4 py-4 text-white text-sm placeholder:text-white/30 outline-none focus:border-white/40 transition-colors"
                />

                <div className="flex flex-col gap-3">
                  <span className="text-white/50 text-xs tracking-[0.2em] uppercase">
                    Тип объекта
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {objectTypes.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setType(t)}
                        className={`btn-cut-sm px-3.5 py-2.5 text-xs transition-colors ${
                          type === t
                            ? 'bg-white text-black'
                            : 'bg-white/[0.06] text-white/60 hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <textarea
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  rows={3}
                  placeholder="Что сейчас с полом? Например: пылит бетон, отслоилось старое покрытие"
                  className="btn-cut-sm bg-white/[0.06] border border-white/12 px-4 py-4 text-white text-sm placeholder:text-white/30 outline-none focus:border-white/40 transition-colors resize-none"
                />

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="mt-1 w-full py-4 bg-white flex items-center justify-center gap-2 text-black text-sm font-medium hover:bg-white/90 disabled:opacity-60 transition-colors group btn-cut"
                >
                  <span>{status === 'sending' ? 'Отправляем…' : 'Записаться на обследование'}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                {status === 'error' && (
                  <span className="text-white/70 text-xs">
                    Не получилось отправить. Позвоните нам — так быстрее.
                  </span>
                )}

                <span className="text-white/30 text-[11px] leading-relaxed">
                  Нажимая кнопку, вы соглашаетесь на обработку персональных данных.
                </span>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
