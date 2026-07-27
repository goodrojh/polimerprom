type Props = { className?: string }

/**
 * Фирменный знак: четыре квадрата со скруглённым внутренним углом,
 * развёрнутые вертушкой — читается как разлив состава от центра.
 */
export default function Logo({ className = 'w-14 h-14' }: Props) {
  const quadrant = 'M16 16 H120 V72 A48 48 0 0 1 72 120 H16 Z'

  return (
    <svg viewBox="0 0 256 256" className={className} fill="white" aria-hidden="true">
      <path d={quadrant} />
      <path d={quadrant} transform="rotate(90 128 128)" />
      <path d={quadrant} transform="rotate(180 128 128)" />
      <path d={quadrant} transform="rotate(270 128 128)" />
    </svg>
  )
}
