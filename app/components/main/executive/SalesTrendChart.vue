<script setup lang="ts">
import { computed } from 'vue'
import type { ApexOptions } from 'apexcharts'
import VueApexCharts from 'vue3-apexcharts'
import { ChartColumnBigIcon } from '@lucide/vue'
import CardTitle from '@/components/common/CardTitle.vue'
import { useTheme } from '@/composables/useTheme'
import type { ExecutiveSummary } from '@/services'
import { chartFontFamily, customerSeriesColors } from '@/utils/chart-theme'
import {
  formatBaht,
  formatCompact,
  formatDateRange,
  formatMonth,
  formatNumber,
  formatShortDate,
} from '@/utils/format'

const props = defineProps<{ summary: ExecutiveSummary }>()

const { isDarkMode } = useTheme()

const points = computed(() => props.summary.trend)
const title = computed(
  () =>
    ({ day: 'ยอดขายรายวัน', week: 'ยอดขายรายสัปดาห์', month: 'ยอดขายรายเดือน' })[
      props.summary.granularity
    ],
)
const colors = computed(() => customerSeriesColors[isDarkMode.value ? 'dark' : 'light'])

const legend = computed(() => [
  { label: 'ลูกค้าเก่า', color: colors.value.returning },
  { label: 'ลูกค้าใหม่', color: colors.value.new },
])

const series = computed(() => [
  { name: 'ลูกค้าเก่า', data: points.value.map((point) => point.returning_sales) },
  { name: 'ลูกค้าใหม่', data: points.value.map((point) => point.new_sales) },
])

const periodLabel = (index: number) => {
  const point = points.value[index]
  return point ? formatDateRange(point.from, point.to) : ''
}

const options = computed<ApexOptions>(() => {
  const labelStyle = {
    fontSize: '12px',
    fontFamily: chartFontFamily,
    colors: isDarkMode.value ? '#94A3B8' : '#6B7280',
  }
  return {
    chart: {
      type: 'bar',
      stacked: true,
      fontFamily: chartFontFamily,
      toolbar: { show: false },
      zoom: { enabled: false },
      animations: { enabled: false },
    },
    colors: [colors.value.returning, colors.value.new],
    plotOptions: {
      bar: {
        // Few columns would otherwise become very wide.
        columnWidth: points.value.length < 8 ? `${points.value.length * 5}%` : '65%',
        borderRadius: 3,
        borderRadiusApplication: 'end',
        borderRadiusWhenStacked: 'last',
      },
    },
    // A gap in the surface color between the two parts of a column.
    stroke: { show: true, width: 1.5, colors: [isDarkMode.value ? '#171f2f' : '#ffffff'] },
    legend: { show: false },
    dataLabels: { enabled: false },
    grid: { borderColor: isDarkMode.value ? '#1E2640' : '#F3F4F6', strokeDashArray: 0 },
    tooltip: {
      shared: true,
      intersect: false,
      x: { formatter: (_, context) => periodLabel(context?.dataPointIndex ?? -1) },
      y: { formatter: (value) => (value === null ? '–' : formatBaht(value)) },
    },
    xaxis: {
      type: 'category',
      categories: points.value.map((point) =>
        props.summary.granularity === 'month' ? formatMonth(point.from) : formatShortDate(point.from),
      ),
      tickAmount: 8,
      axisBorder: { show: false },
      axisTicks: { show: false },
      labels: { rotate: 0, hideOverlappingLabels: true, style: labelStyle },
    },
    yaxis: {
      min: 0,
      forceNiceScale: true,
      labels: { formatter: formatCompact, style: labelStyle },
    },
    responsive: [{ breakpoint: 640, options: { xaxis: { tickAmount: 3 } } }],
  }
})
</script>

<template>
  <section
    class="rounded-2xl border border-gray-200 bg-white p-5 md:p-6 dark:border-gray-800 dark:bg-white/3"
  >
    <div class="flex flex-wrap items-center justify-between gap-3">
      <CardTitle
        :title="title"
        note="แยกลูกค้าใหม่กับลูกค้าเก่า"
        :icon="ChartColumnBigIcon"
        tone="brand"
      />
      <ul class="flex gap-4 text-sm text-gray-600 dark:text-gray-300">
        <li v-for="item in legend" :key="item.label" class="flex items-center gap-2">
          <span class="size-2.5 rounded-full" :style="{ backgroundColor: item.color }" />
          {{ item.label }}
        </li>
      </ul>
    </div>

    <div class="-mx-2 mt-2 h-80" aria-hidden="true">
      <VueApexCharts type="bar" height="320" :options="options" :series="series" />
    </div>

    <details class="mt-2 text-sm">
      <summary class="w-fit cursor-pointer text-gray-500 dark:text-gray-400">ดูเป็นตาราง</summary>
      <div class="custom-scrollbar mt-3 max-h-80 overflow-auto" tabindex="0">
        <table class="w-full whitespace-nowrap text-gray-800 dark:text-white/90">
          <thead class="text-xs text-gray-500 dark:text-gray-400">
            <tr>
              <th class="py-2 pe-4 text-start font-medium">ช่วงวันที่</th>
              <th class="py-2 pe-4 text-end font-medium">ออเดอร์</th>
              <th class="py-2 pe-4 text-end font-medium">ลูกค้าเก่า</th>
              <th class="py-2 pe-4 text-end font-medium">ลูกค้าใหม่</th>
              <th class="py-2 pe-3 text-end font-medium">รวม</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100 dark:divide-gray-800">
            <tr v-for="point in [...points].reverse()" :key="point.from">
              <td class="py-2 pe-4">{{ formatDateRange(point.from, point.to) }}</td>
              <td class="py-2 pe-4 text-end">{{ formatNumber(point.orders) }}</td>
              <td class="py-2 pe-4 text-end">{{ formatBaht(point.returning_sales) }}</td>
              <td class="py-2 pe-4 text-end">{{ formatBaht(point.new_sales) }}</td>
              <td class="py-2 pe-3 text-end font-medium">
                {{ formatBaht(point.returning_sales + point.new_sales) }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </details>
  </section>
</template>
