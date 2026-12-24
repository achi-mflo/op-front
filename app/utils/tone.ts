/**
 * Icon colors. A kind of figure keeps its color on every page:
 * brand = sales, blue = orders, purple = customers, orange = averages, red = problems.
 */
export type Tone = 'brand' | 'blue' | 'purple' | 'orange' | 'red' | 'gray'

export const toneClasses: Record<Tone, string> = {
  brand: 'bg-brand-50 text-brand-500 dark:bg-brand-500/15 dark:text-brand-400',
  blue: 'bg-blue-light-50 text-blue-light-700 dark:bg-blue-light-500/15 dark:text-blue-light-400',
  purple:
    'bg-theme-purple-500/10 text-theme-purple-500 dark:bg-theme-purple-500/20 dark:text-theme-purple-400',
  orange: 'bg-orange-50 text-orange-600 dark:bg-orange-500/15 dark:text-orange-400',
  red: 'bg-error-50 text-error-600 dark:bg-error-500/15 dark:text-error-400',
  gray: 'bg-gray-100 text-gray-600 dark:bg-white/5 dark:text-gray-400',
}

/** Bars in ranked lists. */
export const toneBarClasses: Record<Tone, string> = {
  brand: 'bg-brand-500 dark:bg-brand-400',
  blue: 'bg-blue-light-600 dark:bg-blue-light-500',
  purple: 'bg-theme-purple-500',
  orange: 'bg-orange-500',
  red: 'bg-error-500',
  gray: 'bg-gray-400',
}
