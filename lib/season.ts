const NAIROBI_TIME_ZONE = 'Africa/Nairobi'
const SEASONAL_MODE_ENV_KEY = 'NEXT_PUBLIC_SEASONAL_MODE'

function getSeasonalMode(): 'christmas' | 'off' | 'auto' {
  const value = process.env[SEASONAL_MODE_ENV_KEY]?.trim().toLowerCase()
  if (value === 'christmas' || value === 'off') return value
  return 'auto'
}

export function isChristmasSeason(date: Date = new Date()): boolean {
  const mode = getSeasonalMode()
  if (mode === 'christmas') return true
  if (mode === 'off') return false
  if (Number.isNaN(date.getTime())) return false

  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: NAIROBI_TIME_ZONE,
    month: 'numeric',
    day: 'numeric',
  }).formatToParts(date)

  const month = Number(parts.find((part) => part.type === 'month')?.value)
  const day = Number(parts.find((part) => part.type === 'day')?.value)

  return (month === 12 && day >= 1) || (month === 1 && day <= 6)
}
