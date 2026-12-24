import {
  endOfMonth,
  parseDate,
  startOfMonth,
  startOfYear,
  today as todayIn,
} from '@internationalized/date'
import type { CalendarDate } from '@internationalized/date'

/** Dates are `YYYY-MM-DD` in Thai time, both included. */
export interface DateRange {
  from: string
  to: string
}

export interface DateRangePreset extends DateRange {
  key: string
  label: string
}

export const thaiToday = () => todayIn('Asia/Bangkok')

const preset = (
  key: string,
  label: string,
  from: CalendarDate,
  to: CalendarDate,
): DateRangePreset => ({ key, label, from: from.toString(), to: to.toString() })

export const lastDays = (days: number, label = `${days} วันล่าสุด`) => {
  const today = thaiToday()
  return preset(String(days), label, today.subtract({ days: days - 1 }), today)
}

export const commonPresets = (): DateRangePreset[] => {
  const today = thaiToday()
  const yesterday = today.subtract({ days: 1 })
  const lastMonth = startOfMonth(today).subtract({ months: 1 })
  return [
    preset('today', 'วันนี้', today, today),
    preset('yesterday', 'เมื่อวาน', yesterday, yesterday),
    lastDays(7),
    lastDays(30),
    preset('this_month', 'เดือนนี้', startOfMonth(today), today),
    preset('last_month', 'เดือนที่แล้ว', lastMonth, endOfMonth(lastMonth)),
    lastDays(90),
    preset('this_year', 'ปีนี้', startOfYear(today), today),
    lastDays(365, '1 ปีล่าสุด'),
  ]
}

const toDate = (value: unknown) => {
  if (typeof value !== 'string') return undefined
  try {
    return parseDate(value)
  } catch {
    return undefined
  }
}

/** Reads a range from the URL. Undefined when it is incomplete or outside the limits. */
export const parseRange = (
  from: unknown,
  to: unknown,
  limits: { min?: string; maxDays?: number } = {},
): DateRange | undefined => {
  const start = toDate(from)
  const end = toDate(to)
  if (!start || !end || start.compare(end) > 0 || end.compare(thaiToday()) > 0) return undefined
  if (limits.min && start.compare(parseDate(limits.min)) < 0) return undefined
  if (limits.maxDays && end.compare(start) >= limits.maxDays) return undefined
  return { from: start.toString(), to: end.toString() }
}
