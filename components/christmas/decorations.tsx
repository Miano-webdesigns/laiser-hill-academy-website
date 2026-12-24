type DecorationProps = {
  className?: string
}

type Needle = {
  path: string
  width: number
  color: string
}

const PINE_NEEDLES: Needle[] = buildPineNeedles()

function buildPineNeedles(): Needle[] {
  const needles: Needle[] = []
  const start = [6, 12] as const
  const control = [118, 26] as const
  const end = [286, 166] as const

  for (let index = 0; index < 17; index += 1) {
    const t = 0.07 + index * 0.054
    const inv = 1 - t
    const x = inv * inv * start[0] + 2 * inv * t * control[0] + t * t * end[0]
    const y = inv * inv * start[1] + 2 * inv * t * control[1] + t * t * end[1]
    const tangentX = 2 * inv * (control[0] - start[0]) + 2 * t * (end[0] - control[0])
    const tangentY = 2 * inv * (control[1] - start[1]) + 2 * t * (end[1] - control[1])
    const tangentAngle = Math.atan2(tangentY, tangentX)
    const length = 22 + Math.sin(Math.PI * t) * 28

    for (const side of [-1, 1]) {
      const spread = Math.PI / (side === 1 ? 2.85 : 2.65)
      const angle = tangentAngle + side * spread
      const tipX = x + Math.cos(angle) * length
      const tipY = y + Math.sin(angle) * length
      const midX = (x + tipX) / 2 + Math.cos(angle + Math.PI / 2) * side * 5
      const midY = (y + tipY) / 2 + Math.sin(angle + Math.PI / 2) * side * 5
      const color = (index + (side === 1 ? 0 : 1)) % 3 === 0 ? '#DCEBEE' : (index % 4 === 0 ? '#A8C7CF' : '#BFD8DE')

      needles.push({
        path: `M ${x.toFixed(1)} ${y.toFixed(1)} Q ${midX.toFixed(1)} ${midY.toFixed(1)} ${tipX.toFixed(1)} ${tipY.toFixed(1)}`,
        width: 3.4 - t * 1.3,
        color,
      })
    }
  }

  return needles
}

const GLITTER_DOTS = [
  [40, 46, 1.2],
  [56, 40, 1],
  [62, 52, 0.9],
  [34, 66, 1],
  [44, 60, 0.8],
  [64, 74, 1.2],
  [52, 82, 1],
  [74, 62, 0.8],
  [58, 92, 0.9],
  [42, 88, 0.8],
  [70, 86, 1],
  [30, 82, 0.8],
] as const

const POINSETTIA_ANGLES = [0, 60, 120, 180, 240, 300]
const POINSETTIA_INNER_ANGLES = [30, 90, 150, 210, 270, 330]

export function PineSpray({ className }: DecorationProps) {
  return (
    <svg className={className} viewBox="0 0 300 220" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M 6 12 C 118 26 180 88 286 166"
        stroke="#90B3BD"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <path
        d="M 15 16 C 112 38 176 94 272 158"
        stroke="#D7E9EC"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.7"
      />
      {PINE_NEEDLES.filter((_, index) => index % 2 === 0).map((needle, index) => (
        <path
          key={`rear-${index}`}
          d={needle.path}
          stroke="#A9C9D1"
          strokeWidth={needle.width + 1.1}
          strokeLinecap="round"
          opacity="0.62"
        />
      ))}
      {PINE_NEEDLES.map((needle, index) => (
        <path
          key={`needle-${index}`}
          d={needle.path}
          stroke={needle.color}
          strokeWidth={needle.width}
          strokeLinecap="round"
        />
      ))}
    </svg>
  )
}

export function Bauble({ className, variant }: DecorationProps & { variant: 'red' | 'silver' }) {
  const isRed = variant === 'red'
  const body = isRed ? '#C0233A' : '#E8F0F2'
  const rim = isRed ? '#8E1427' : '#B4C8CE'
  const shade = isRed ? '#7F1021' : '#9BB3BA'

  return (
    <svg className={className} viewBox="0 0 100 122" fill="none" aria-hidden="true" focusable="false">
      <path d="M50 0 C51 5 51 10 50 15" stroke="#D4A537" strokeWidth="2" strokeLinecap="round" opacity="0.9" />
      <rect x="41" y="14" width="18" height="10" rx="3" fill="#D4A537" />
      <rect x="45" y="22" width="10" height="5" rx="1.5" fill="#B6831D" />
      <circle cx="50" cy="72" r="40" fill={body} />
      <circle cx="50" cy="72" r="40" stroke={rim} strokeWidth="1.5" opacity="0.65" />
      <path d="M58 34 C70 45 75 62 72 82" stroke={shade} strokeWidth="10" strokeLinecap="round" opacity="0.18" />
      <ellipse
        cx="35"
        cy="56"
        rx="9"
        ry="15"
        fill="#FFFFFF"
        opacity={isRed ? '0.26' : '0.72'}
        transform="rotate(24 35 56)"
      />
      <circle cx="69" cy="94" r="9" fill="#FFFFFF" opacity={isRed ? '0.08' : '0.35'} />
      {GLITTER_DOTS.map(([cx, cy, radius], index) => (
        <circle key={index} cx={cx} cy={cy} r={radius} fill="#FFFFFF" opacity={isRed ? '0.46' : '0.92'} />
      ))}
      <path d="M28 88 C34 98 41 104 50 105" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.3" />
    </svg>
  )
}

export function GoldStar({ className }: DecorationProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M12 1.8 15.05 8.2 22.1 9.13 17 14.03 18.3 21.02 12 17.75 5.76 21.02 7 14.03 1.9 9.13 8.95 8.2 12 1.8Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function Poinsettia({ className }: DecorationProps) {
  return (
    <svg className={className} viewBox="0 0 140 140" aria-hidden="true" focusable="false">
      <g transform="translate(70 72)">
        {POINSETTIA_ANGLES.map((angle) => (
          <path
            key={`leaf-${angle}`}
            d="M 0 4 C -23 -16 -22 -46 0 -66 C 22 -46 23 -16 0 4 Z"
            fill="#6C927C"
            opacity="0.62"
            transform={`rotate(${angle})`}
          />
        ))}
        {POINSETTIA_INNER_ANGLES.map((angle) => (
          <path
            key={`bract-${angle}`}
            d="M 0 5 C -25 -12 -25 -45 0 -64 C 25 -45 25 -12 0 5 Z"
            fill="#B51F35"
            transform={`rotate(${angle})`}
          />
        ))}
        {POINSETTIA_ANGLES.map((angle) => (
          <path
            key={`inner-${angle}`}
            d="M 0 3 C -16 -12 -16 -34 0 -48 C 16 -34 16 -12 0 3 Z"
            fill="#D2364E"
            transform={`rotate(${angle})`}
          />
        ))}
        <circle r="11" fill="#D4A537" />
        <circle r="8.5" stroke="#B6831D" strokeWidth="1" opacity="0.7" />
        {[
          [0, -4],
          [5, -1],
          [3, 5],
          [-3, 5],
          [-5, -1],
          [-1, 0],
        ].map(([cx, cy], index) => (
          <circle key={index} cx={cx} cy={cy} r={1.7} fill="#F1CF79" />
        ))}
      </g>
    </svg>
  )
}

export function GiftBox({ className }: DecorationProps) {
  return (
    <svg className={className} viewBox="0 0 132 132" aria-hidden="true" focusable="false">
      <ellipse cx="66" cy="119" rx="47" ry="7" fill="#8FAFB9" opacity="0.17" />
      <rect x="24" y="59" width="84" height="58" rx="4" fill="#FFFFFF" stroke="#D2DCDF" strokeWidth="1.5" />
      <rect x="60" y="59" width="14" height="58" fill="#C0233A" />
      <rect x="16" y="45" width="100" height="20" rx="4" fill="#FDFDFD" stroke="#D2DCDF" strokeWidth="1.5" />
      <rect x="60" y="45" width="14" height="20" fill="#C0233A" />
      <path d="M66 46 C54 27 39 18 32 28 C27 37 40 48 66 46 Z" fill="#C0233A" />
      <path d="M66 46 C78 27 93 18 100 28 C105 37 92 48 66 46 Z" fill="#C0233A" />
      <path d="M37 32 C43 30 51 34 59 42" stroke="#E15168" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
      <path d="M95 32 C89 30 81 34 73 42" stroke="#E15168" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
      <path d="M62 50 C54 58 48 66 45 78" stroke="#C0233A" strokeWidth="6" strokeLinecap="round" />
      <path d="M70 50 C78 58 84 67 86 78" stroke="#C0233A" strokeWidth="6" strokeLinecap="round" />
      <circle cx="66" cy="46" r="6.7" fill="#A91B30" />
      <path d="M28 66 H58" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.9" />
    </svg>
  )
}
