import { industries } from '../data/site'

export default function Marquee() {
  const row = [...industries, ...industries]

  return (
    <div className="border-y border-white/10 overflow-hidden py-5">
      <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
        {row.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-10">
            <span className="text-white/45 text-sm md:text-base tracking-[-0.01em]">{item}</span>
            <span className="w-1 h-1 bg-white/25 rounded-full" />
          </span>
        ))}
      </div>
    </div>
  )
}
