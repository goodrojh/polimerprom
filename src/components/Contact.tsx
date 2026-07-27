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

const field =
  'btn-cut-sm bg-bg border border-line px-4 py-4 text-ink text-sm placeholder:text-ink-3 outline-none focus:border-ink transition-colors'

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
    <section id="contact" className="px-4 md:px-6 lg:px-10 py-20 md:py-24">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <Reveal className="lg:col-span-6 flex flex-col justify-between gap-10 cut-media border border-line bg-surface p-8 md:p-12">
            <div className="flex flex-col gap-5">
              <div className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 bg-ink-3 rounded-full" />
                <span className="text-ink-3 text-[11px] md:text-xs tracking-[0.24em] uppercase">
                  Бесплатное обследование
                </span>
              </div>

              <h2 className="text-ink text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.06] tracking-[-0.035em]">
                Приедем, замерим
                <br />
                и скажем правду
                <br />
                про ваш бетон
              </h2>

              <p className="text-ink-2 text-base leading-relaxed max-w-[440px]">
                Влажность, прочность на отрыв, ровность, карта дефектов. Протокол остаётся у вас
                независимо от того, будете ли вы работать с нами. Если полимер вашему объекту не
                нужен — так и скажем.
              </p>
            </div>

            <div className="flex flex-col gap-1">
              <a
                href={contacts.phoneHref}
                className="group flex items-center gap-4 py-4 border-t border-line"
              >
                <Phone className="w-5 h-5 text-ink-3 group-hover:text-ink transition-colors" />
                <span className="text-ink text-xl md:text-2xl font-medium tracking-[-0.03em]">
                  {contacts.phone}
                </span>
              </a>

              <a
                href={contacts.emailHref}
                className="group flex items-center gap-4 py-4 border-t border-line"
              >
                <Mail className="w-5 h-5 text-ink-3 group-hover:text-ink transition-colors" />
                <span className="text-ink-2 group-hover:text-ink text-base transition-colors">
                  {contacts.email}
                </span>
              </a>

              <div className="flex items-center gap-4 py-4 border-t border-line">
                <MapPin className="w-5 h-5 text-ink-3" />
                <span className="text-ink-2 text-sm">
                  {contacts.geo} · {contacts.schedule}
                </span>
              </div>

              <a
                href={contacts.max}
                target="_blank"
                rel="noopener noreferrer"
                className="on-surface mt-3 w-full sm:w-auto sm:self-start px-7 py-3.5 text-ink text-sm font-medium btn-cut-border"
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
            className="lg:col-span-6 cut-media border border-line bg-surface p-8 md:p-12 flex flex-col justify-center"
          >
            {status === 'done' ? (
              <div className="flex flex-col gap-5">
                <h3 className="text-ink text-3xl font-medium tracking-[-0.03em]">
                  Заявка сформирована
                </h3>
                <p className="text-ink-2 text-base leading-relaxed">
                  Мы свяжемся в течение рабочего дня и согласуем дату выезда. Если письмо не
                  открылось автоматически — просто позвоните, это быстрее.
                </p>
                <a
                  href={contacts.phoneHref}
                  className="self-start px-7 py-3.5 bg-ink text-surface text-sm font-medium hover:bg-ink-2 transition-colors btn-cut"
                >
                  {contacts.phone}
                </a>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="flex flex-col gap-4">
                <h3 className="text-ink text-2xl md:text-3xl font-medium tracking-[-0.03em] mb-2">
                  Вызвать замерщика
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Имя"
                    className={field}
                  />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Телефон *"
                    className={field}
                  />
                </div>

                <input
                  type="number"
                  min={0}
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  placeholder="Площадь, м²"
                  className={field}
                />

                <div className="flex flex-col gap-3">
                  <span className="text-ink-3 text-xs tracking-[0.2em] uppercase">Тип объекта</span>
                  <div className="flex flex-wrap gap-2">
                    {objectTypes.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setType(t)}
                        className={`btn-cut-sm px-3.5 py-2.5 text-[13px] transition-colors ${
                          type === t
                            ? 'bg-ink text-surface'
                            : 'bg-bg text-ink-2 hover:text-ink hover:bg-line'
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
                  className={`${field} resize-none`}
                />

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="mt-1 w-full py-4 bg-ink flex items-center justify-center gap-2 text-surface text-sm font-medium hover:bg-ink-2 disabled:opacity-60 transition-colors group btn-cut"
                >
                  <span>{status === 'sending' ? 'Отправляем…' : 'Записаться на обследование'}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                {status === 'error' && (
                  <span className="text-ink-2 text-xs">
                    Не получилось отправить. Позвоните нам — так быстрее.
                  </span>
                )}

                <span className="text-ink-3 text-[11px] leading-relaxed">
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
