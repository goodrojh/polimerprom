import { industries } from '../data/site'

export default function Marquee() {
  const row = [...industries, ...industries]

  return (
    <div className="border-y border-line bg-surface overflow-hidden py-5">
      <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
        {row.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-10">
            <span className="text-ink-2 text-sm md:text-base">{item}</span>
            <span className="w-1 h-1 bg-ink-3 rounded-full" />
          </span>
        ))}
      </div>
    </div>
  )
}
