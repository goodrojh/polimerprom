import { useMemo, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { coatings, substrates } from '../data/site'
import { formatPrice, sendLead } from '../lib/lead'
import Section from './Section'
import Reveal from './Reveal'

/** Скидка за объём: чем больше площадь, тем ниже цена квадрата. */
function volumeFactor(area: number) {
  if (area >= 5000) return 0.88
  if (area >= 2000) return 0.93
  if (area >= 800) return 0.97
  return 1
}

/** Ориентировочный срок: производительность звена плюс набор прочности. */
function workDays(area: number) {
  return Math.max(4, Math.round(area / 260) + 3)
}

export default function Calculator() {
  const [area, setArea] = useState(1500)
  const [coatingId, setCoatingId] = useState(coatings[2].id)
  const [substrateId, setSubstrateId] = useState(substrates[1].id)

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')

  const coating = coatings.find((c) => c.id === coatingId)!
  const substrate = substrates.find((s) => s.id === substrateId)!

  const result = useMemo(() => {
    const k = volumeFactor(area)
    const min = (coating.priceFrom + substrate.add[0]) * k
    const max = (coating.priceTo + substrate.add[1]) * k
    return {
      perMin: min,
      perMax: max,
      totalMin: min * area,
      totalMax: max * area,
      days: workDays(area),
      discount: Math.round((1 - k) * 100),
    }
  }, [area, coating, substrate])

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!phone.trim()) return
    setStatus('sending')
    try {
      await sendLead({
        name,
        phone,
        area: String(area),
        object: `${coating.name}, основание: ${substrate.label}`,
        comment: `Расчёт на сайте: ${formatPrice(result.totalMin)}–${formatPrice(
          result.totalMax,
        )} ₽, ориентировочно ${result.days} дней`,
        source: 'Калькулятор',
      })
      setStatus('done')
    } catch {
      setStatus('error')
    }
  }

  return (
    <Section
      id="calc"
      eyebrow="Расчёт стоимости"
      title={
        <>
          Посчитайте вилку за минуту,
          <br className="hidden md:block" /> точную смету пришлём за 24 часа
        </>
      }
      lead="Калькулятор показывает реальный рыночный диапазон вместе с подготовкой основания. Он намеренно не занижает цифру: смета после обследования почти всегда попадает внутрь этой вилки."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Reveal className="lg:col-span-7 cut-card border border-white/12 bg-white/[0.03] p-7 md:p-10 flex flex-col gap-10">
          <div className="flex flex-col gap-5">
            <div className="flex items-end justify-between gap-4">
              <label htmlFor="area" className="text-white/50 text-xs tracking-[0.2em] uppercase">
                Площадь помещения
              </label>
              <span className="text-white text-2xl md:text-3xl tracking-[-0.03em]">
                {formatPrice(area)}
                <span className="text-white/50 text-base ml-1.5">м²</span>
              </span>
            </div>

            <input
              id="area"
              type="range"
              min={100}
              max={20000}
              step={50}
              value={area}
              onChange={(e) => setArea(Number(e.target.value))}
              className="w-full cursor-pointer"
            />

            <div className="flex justify-between text-white/30 text-[11px]">
              <span>100 м²</span>
              <span>20 000 м²</span>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <span className="text-white/50 text-xs tracking-[0.2em] uppercase">Система покрытия</span>
            <div className="flex flex-wrap gap-2.5">
              {coatings.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCoatingId(c.id)}
                  className={`btn-cut-sm px-4 py-2.5 text-xs md:text-sm transition-colors ${
                    coatingId === c.id
                      ? 'bg-white text-black'
                      : 'bg-white/[0.06] text-white/60 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <span className="text-white/50 text-xs tracking-[0.2em] uppercase">
              Состояние основания
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {substrates.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSubstrateId(s.id)}
                  className={`btn-cut-sm px-4 py-3.5 text-left transition-colors ${
                    substrateId === s.id
                      ? 'bg-white text-black'
                      : 'bg-white/[0.06] text-white/60 hover:bg-white/10'
                  }`}
                >
                  <span className="block text-sm">{s.label}</span>
                  <span
                    className={`block text-[11px] mt-0.5 ${
                      substrateId === s.id ? 'text-black/55' : 'text-white/35'
                    }`}
                  >
                    {s.hint}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal
          delay={0.1}
          className="lg:col-span-5 cut-card border border-white/20 bg-white/[0.06] p-7 md:p-10 flex flex-col gap-8"
        >
          <div className="flex flex-col gap-2">
            <span className="text-white/50 text-xs tracking-[0.2em] uppercase">
              Ориентировочная стоимость
            </span>
            <span className="text-white text-3xl md:text-[2.6rem] leading-none tracking-[-0.04em]">
              {formatPrice(result.totalMin)}
              <span className="text-white/40"> — </span>
              {formatPrice(result.totalMax)}
              <span className="text-white/50 text-lg ml-2">₽</span>
            </span>
            <span className="text-white/50 text-sm">
              {formatPrice(result.perMin)}–{formatPrice(result.perMax)} ₽ за м²
              {result.discount > 0 && (
                <span className="text-white/80"> · скидка за объём {result.discount} %</span>
              )}
            </span>
          </div>

          <div className="flex items-center justify-between py-4 border-y border-white/12">
            <span className="text-white/50 text-sm">Срок работ</span>
            <span className="text-white text-lg">≈ {result.days} дней</span>
          </div>

          {status === 'done' ? (
            <div className="flex flex-col gap-3">
              <span className="text-white text-lg tracking-[-0.02em]">Заявка сформирована</span>
              <p className="text-white/55 text-sm leading-relaxed">
                Если почтовый клиент не открылся, позвоните — посчитаем голосом за пять минут.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="flex flex-col gap-3">
              <span className="text-white/50 text-xs tracking-[0.2em] uppercase mb-1">
                Прислать точную смету
              </span>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Как к вам обращаться"
                className="btn-cut-sm bg-white/[0.06] border border-white/12 px-4 py-3.5 text-white text-sm placeholder:text-white/30 outline-none focus:border-white/40 transition-colors"
              />

              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Телефон *"
                className="btn-cut-sm bg-white/[0.06] border border-white/12 px-4 py-3.5 text-white text-sm placeholder:text-white/30 outline-none focus:border-white/40 transition-colors"
              />

              <button
                type="submit"
                disabled={status === 'sending'}
                className="mt-1 w-full py-4 bg-white flex items-center justify-center gap-2 text-black text-sm font-medium hover:bg-white/90 disabled:opacity-60 transition-colors group btn-cut"
              >
                <span>{status === 'sending' ? 'Отправляем…' : 'Получить смету за 24 часа'}</span>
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
    </Section>
  )
}
