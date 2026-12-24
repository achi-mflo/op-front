/** Display formats from docs/design.md, section 8. */

const LOCALE = 'th-TH-u-ca-buddhist'

const bahtFormat = new Intl.NumberFormat('th-TH', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})
const numberFormat = new Intl.NumberFormat('th-TH')
const compactFormat = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 })
const dateFormat = new Intl.DateTimeFormat(LOCALE, {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})
const shortDateFormat = new Intl.DateTimeFormat(LOCALE, {
  day: 'numeric',
  month: 'short',
  timeZone: 'UTC',
})
const timeFormat = new Intl.DateTimeFormat('th-TH', {
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Asia/Bangkok',
})

/** ฿1,250.00 */
export const formatBaht = (amount: number) =>
  `${amount < 0 ? '-' : ''}฿${bahtFormat.format(Math.abs(amount))}`

export const formatNumber = (value: number) => numberFormat.format(value)

/** 12.5K, for chart axes */
export const formatCompact = (value: number) => compactFormat.format(value)

/** `2026-12-24` to 24 ธ.ค. 2569 */
export const formatDate = (date: string) =>
  dateFormat
    .formatToParts(new Date(`${date}T00:00:00Z`))
    .filter((part) => part.type !== 'era')
    .map((part) => part.value)
    .join('')
    .trim()

/** `2026-12-24` to 24 ธ.ค. */
export const formatShortDate = (date: string) =>
  shortDateFormat.format(new Date(`${date}T00:00:00Z`))

/** ISO date and time to 14:30, Thai time */
export const formatTime = (dateTime: string) => timeFormat.format(new Date(dateTime))

/** 081-234-5678 */
export const formatPhone = (phone: string) => phone.replace(/^(\d{3})(\d{3})(\d{4})$/, '$1-$2-$3')

export const formatDaysAgo = (days: number) => {
  if (days <= 0) return 'วันนี้'
  return days === 1 ? 'เมื่อวาน' : `${formatNumber(days)} วันก่อน`
}

/** 1 ธ.ค. – 24 ธ.ค. 2569, with both years only when they differ */
export const formatDateRange = (from: string, to: string) => {
  if (from === to) return formatDate(to)
  const start = from.slice(0, 4) === to.slice(0, 4) ? formatShortDate(from) : formatDate(from)
  return `${start} – ${formatDate(to)}`
}

/** Share of a whole, 22.8% */
export const formatShare = (part: number, whole: number) =>
  `${whole ? formatNumber(Math.round((part / whole) * 1000) / 10) : 0}%`

/** Change in percent with one decimal, or undefined when there is nothing to compare with. */
export const percentChange = (current: number, previous: number) =>
  previous ? Math.round(((current - previous) / previous) * 1000) / 10 : undefined

const monthFormat = new Intl.DateTimeFormat(LOCALE, {
  month: 'short',
  year: '2-digit',
  timeZone: 'UTC',
})

/** `2026-12-24` to ธ.ค. 69 */
export const formatMonth = (date: string) =>
  monthFormat
    .formatToParts(new Date(`${date}T00:00:00Z`))
    .filter((part) => part.type === 'month' || part.type === 'year')
    .map((part) => part.value)
    .join(' ')
