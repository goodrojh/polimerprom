import type { ReactNode } from 'react'
import Reveal from './Reveal'

type Props = {
  id?: string
  eyebrow: string
  title: ReactNode
  lead?: ReactNode
  children: ReactNode
  className?: string
}

export default function Section({ id, eyebrow, title, lead, children, className = '' }: Props) {
  return (
    <section id={id} className={`px-4 md:px-6 lg:px-10 py-20 md:py-24 ${className}`}>
      <div className="max-w-[1400px] mx-auto">
        <Reveal className="flex flex-col gap-5 mb-12 md:mb-14">
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 bg-ink-3 rounded-full" />
            <span className="text-ink-3 text-[11px] md:text-xs tracking-[0.24em] uppercase">
              {eyebrow}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-end">
            <h2 className="lg:col-span-7 text-ink text-3xl sm:text-4xl md:text-5xl font-medium leading-[1.08] tracking-[-0.035em]">
              {title}
            </h2>
            {lead && (
              <p className="lg:col-span-5 text-ink-2 text-base leading-relaxed">{lead}</p>
            )}
          </div>
        </Reveal>

        {children}
      </div>
    </section>
  )
}
