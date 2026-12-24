/**
 * Brand shades for chart options, which need literal colors.
 * Keep in sync with `--color-brand-*` in assets/main.css.
 */
export const brandColors = {
  400: '#4cc047',
  500: '#15831f',
} as const

export const chartFontFamily = "'Google Sans', sans-serif"

/**
 * Returning and new customers. Checked for color blindness on both surfaces, so
 * dark mode has its own green. The classes in SalesSources.vue use the same colors.
 */
export const customerSeriesColors = {
  light: { returning: brandColors[500], new: '#7a5af8' },
  dark: { returning: '#3aa337', new: '#7a5af8' },
} as const
