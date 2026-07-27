import { contacts } from '../data/site'

export type Lead = {
  name: string
  phone: string
  area?: string
  object?: string
  comment?: string
  source: string
}

/**
 * Куда уходят заявки.
 *
 * Пока бэкенда нет, форма открывает почтовый клиент с уже заполненным письмом.
 * Когда появится приёмник заявок (CRM, Telegram-бот, скрипт на хостинге) —
 * впишите его URL сюда, и форма начнёт отправлять POST с JSON-телом Lead.
 */
export const LEAD_ENDPOINT = ''

const label: Record<keyof Omit<Lead, 'source'>, string> = {
  name: 'Имя',
  phone: 'Телефон',
  area: 'Площадь, м²',
  object: 'Тип объекта',
  comment: 'Комментарий',
}

function toText(lead: Lead) {
  const rows = (Object.keys(label) as (keyof typeof label)[])
    .filter((k) => lead[k])
    .map((k) => `${label[k]}: ${lead[k]}`)

  return [`Заявка с сайта — ${lead.source}`, '', ...rows].join('\n')
}

export async function sendLead(lead: Lead): Promise<'sent' | 'mailto'> {
  if (LEAD_ENDPOINT) {
    const res = await fetch(LEAD_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(lead),
    })
    if (!res.ok) throw new Error(`Сервер ответил ${res.status}`)
    return 'sent'
  }

  const subject = encodeURIComponent(`Заявка с сайта — ${lead.source}`)
  const body = encodeURIComponent(toText(lead))
  window.location.href = `${contacts.emailHref}?subject=${subject}&body=${body}`
  return 'mailto'
}

export function formatPrice(value: number) {
  return new Intl.NumberFormat('ru-RU').format(Math.round(value))
}
