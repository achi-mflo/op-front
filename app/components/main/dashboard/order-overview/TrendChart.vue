<script setup lang="ts">
import { computed, ref } from 'vue'
import type { ApexOptions } from 'apexcharts'
import VueApexCharts from 'vue3-apexcharts'
import { ChartLineIcon } from '@lucide/vue'
import CardTitle from '@/components/common/CardTitle.vue'
import { Button } from '@/components/ui/button'
import { ButtonGroup } from '@/components/ui/button-group'
import { useTheme } from '@/composables/useTheme'
import type { DashboardDay } from '@/services'
import { brandColors, chartFontFamily } from '@/utils/chart-theme'
import {
  formatBaht,
  formatCompact,
  formatDate,
  formatNumber,
  formatShortDate,
} from '@/utils/format'

const props = defineProps<{ days: DashboardDay[] }>()

const { isDarkMode } = useTheme()

const measures = [
  { key: 'sales', label: 'ยอดขาย', format: formatBaht },
  { key: 'orders', label: 'จำนวนออเดอร์', format: formatNumber },
] as const

const measure = ref<(typeof measures)[number]>(measures[0])

const series = computed(() => [
  { name: measure.value.label, data: props.days.map((day) => day[measure.value.key]) },
])

const options = computed<ApexOptions>(() => {
  const labelStyle = {
    fontSize: '12px',
    fontFamily: chartFontFamily,
    colors: isDarkMode.value ? '#94A3B8' : '#6B7280',
  }
  return {
    chart: {
      type: 'area',
      fontFamily: chartFontFamily,
      toolbar: { show: false },
      zoom: { enabled: false },
      animations: { enabled: false },
    },
    colors: [isDarkMode.value ? brandColors[400] : brandColors[500]],
    stroke: { curve: 'straight', width: 2, lineCap: 'round' },
    fill: { type: 'solid', opacity: 0.1 },
    markers: {
      size: 0,
      strokeColors: isDarkMode.value ? '#171f2f' : '#fff',
      strokeWidth: 2,
      hover: { size: 5 },
    },
    dataLabels: { enabled: false },
    grid: { borderColor: isDarkMode.value ? '#1E2640' : '#F3F4F6', strokeDashArray: 0 },
    tooltip: {
      x: {
        formatter: (_, context) =>
          formatDate(props.days[context?.dataPointIndex ?? -1]?.date ?? ''),
      },
      y: { formatter: (value) => (value === null ? '–' : measure.value.format(value)) },
    },
    xaxis: {
      type: 'category',
      categories: props.days.map((day) => formatShortDate(day.date)),
      tickAmount: 6,
      axisBorder: { show: false },
      axisTicks: { show: false },
      tooltip: { enabled: false },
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
  <div
    class="rounded-2xl border border-gray-200 bg-white p-5 md:p-6 dark:border-gray-800 dark:bg-white/3"
  >
    <div class="flex flex-wrap items-center justify-between gap-3">
      <CardTitle
        :title="`${measure.label}รายวัน`"
        note="30 วันล่าสุด วันนี้ยังไม่ครบวัน"
        :icon="ChartLineIcon"
        tone="brand"
      />
      <ButtonGroup aria-label="เลือกข้อมูลในกราฟ">
        <Button
          v-for="item in measures"
          :key="item.key"
          variant="outline"
          size="sm"
          :aria-pressed="item.key === measure.key"
          :class="
            item.key === measure.key &&
            'bg-brand-50 text-brand-500 dark:bg-brand-500/15 dark:text-brand-400'
          "
          @click="measure = item"
        >
          {{ item.label }}
        </Button>
      </ButtonGroup>
    </div>

    <div class="-mx-2 mt-2 h-75" aria-hidden="true">
      <VueApexCharts type="area" height="300" :options="options" :series="series" />
    </div>

    <details class="mt-2 text-sm">
      <summary class="w-fit cursor-pointer text-gray-500 dark:text-gray-400">ดูเป็นตาราง</summary>
      <div class="custom-scrollbar mt-3 max-h-80 overflow-y-auto" tabindex="0">
        <table class="w-full text-gray-800 dark:text-white/90">
          <thead class="text-xs text-gray-500 dark:text-gray-400">
            <tr>
              <th class="py-2 text-start font-medium">วันที่</th>
              <th class="py-2 text-end font-medium">ออเดอร์</th>
              <th class="py-2 pe-3 text-end font-medium">ยอดขาย</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-100 dark:divide-gray-800">
            <tr v-for="day in [...days].reverse()" :key="day.date">
              <td class="py-2">{{ formatDate(day.date) }}</td>
              <td class="py-2 text-end">{{ formatNumber(day.orders) }}</td>
              <td class="py-2 pe-3 text-end">{{ formatBaht(day.sales) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </details>
  </div>
</template>
