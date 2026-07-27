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

const chip = 'btn-cut-sm px-4 py-2.5 text-[13px] md:text-sm transition-colors'
const field =
  'btn-cut-sm bg-bg border border-line px-4 py-3.5 text-ink text-sm placeholder:text-ink-3 outline-none focus:border-ink transition-colors'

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
      lead="Калькулятор показывает реальный диапазон вместе с подготовкой основания и намеренно не занижает цифру."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Reveal className="lg:col-span-7 cut-card border border-line bg-surface p-7 md:p-10 flex flex-col gap-9">
          <div className="flex flex-col gap-4">
            <div className="flex items-end justify-between gap-4">
              <label htmlFor="area" className="text-ink-3 text-xs tracking-[0.2em] uppercase">
                Площадь помещения
              </label>
              <span className="text-ink text-2xl md:text-3xl font-medium tracking-[-0.03em]">
                {formatPrice(area)}
                <span className="text-ink-3 text-base font-normal ml-1.5">м²</span>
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

            <div className="flex justify-between text-ink-3 text-[11px]">
              <span>100 м²</span>
              <span>20 000 м²</span>
            </div>
          </div>

          <div className="flex flex-col gap-3.5">
            <span className="text-ink-3 text-xs tracking-[0.2em] uppercase">Система покрытия</span>
            <div className="flex flex-wrap gap-2">
              {coatings.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCoatingId(c.id)}
                  className={`${chip} ${
                    coatingId === c.id
                      ? 'bg-ink text-surface'
                      : 'bg-bg text-ink-2 hover:text-ink hover:bg-line'
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3.5">
            <span className="text-ink-3 text-xs tracking-[0.2em] uppercase">
              Состояние основания
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {substrates.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSubstrateId(s.id)}
                  className={`btn-cut-sm px-4 py-3.5 text-left transition-colors ${
                    substrateId === s.id ? 'bg-ink text-surface' : 'bg-bg text-ink-2 hover:bg-line'
                  }`}
                >
                  <span className="block text-sm font-medium">{s.label}</span>
                  <span
                    className={`block text-[11px] mt-0.5 ${
                      substrateId === s.id ? 'text-surface/60' : 'text-ink-3'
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
          className="lg:col-span-5 cut-card border border-line bg-surface p-7 md:p-10 flex flex-col gap-7"
        >
          <div className="flex flex-col gap-2">
            <span className="text-ink-3 text-xs tracking-[0.2em] uppercase">
              Ориентировочная стоимость
            </span>
            <span className="text-ink text-3xl md:text-[2.4rem] font-medium leading-none tracking-[-0.04em]">
              {formatPrice(result.totalMin)}
              <span className="text-ink-3"> — </span>
              {formatPrice(result.totalMax)}
              <span className="text-ink-3 text-lg font-normal ml-2">₽</span>
            </span>
            <span className="text-ink-2 text-sm">
              {formatPrice(result.perMin)}–{formatPrice(result.perMax)} ₽ за м²
              {result.discount > 0 && (
                <span className="text-ink"> · скидка за объём {result.discount} %</span>
              )}
            </span>
          </div>

          <div className="flex items-center justify-between py-4 border-y border-line">
            <span className="text-ink-2 text-sm">Срок работ</span>
            <span className="text-ink text-lg font-medium">≈ {result.days} дней</span>
          </div>

          {status === 'done' ? (
            <div className="flex flex-col gap-3">
              <span className="text-ink text-lg font-medium">Заявка сформирована</span>
              <p className="text-ink-2 text-sm leading-relaxed">
                Если почтовый клиент не открылся, позвоните — посчитаем голосом за пять минут.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="flex flex-col gap-3">
              <span className="text-ink-3 text-xs tracking-[0.2em] uppercase mb-1">
                Прислать точную смету
              </span>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Как к вам обращаться"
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

              <button
                type="submit"
                disabled={status === 'sending'}
                className="mt-1 w-full py-4 bg-ink flex items-center justify-center gap-2 text-surface text-sm font-medium hover:bg-ink-2 disabled:opacity-60 transition-colors group btn-cut"
              >
                <span>{status === 'sending' ? 'Отправляем…' : 'Получить смету за 24 часа'}</span>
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
    </Section>
  )
}
