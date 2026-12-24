<script setup lang="ts">
import { computed } from 'vue'
import { BanknoteIcon, ShoppingBagIcon } from '@lucide/vue'
import StatCard from '@/components/common/StatCard.vue'
import type { DashboardSummary } from '@/services'
import { formatBaht, formatNumber, formatShortDate, percentChange } from '@/utils/format'

const props = defineProps<{ summary: DashboardSummary }>()

const metrics = computed(() => {
  const { today, yesterday, month, last_month_same_period: lastMonth } = props.summary
  const lastMonthRange = `${formatShortDate(lastMonth.from)} – ${formatShortDate(lastMonth.to)}`
  // Today is still running, so it is not compared in percent with a full day.
  return [
    {
      label: 'ออเดอร์วันนี้',
      icon: ShoppingBagIcon,
      tone: 'blue' as const,
      value: formatNumber(today.orders),
      note: `เมื่อวาน ${formatNumber(yesterday.orders)}`,
    },
    {
      label: 'ยอดขายวันนี้',
      icon: BanknoteIcon,
      tone: 'brand' as const,
      value: formatBaht(today.sales),
      note: `เมื่อวาน ${formatBaht(yesterday.sales)}`,
    },
    {
      label: 'ออเดอร์เดือนนี้',
      icon: ShoppingBagIcon,
      tone: 'blue' as const,
      value: formatNumber(month.orders),
      change: percentChange(month.orders, lastMonth.orders),
      note: `เทียบ ${lastMonthRange}`,
    },
    {
      label: 'ยอดขายเดือนนี้',
      icon: BanknoteIcon,
      tone: 'brand' as const,
      value: formatBaht(month.sales),
      change: percentChange(month.sales, lastMonth.sales),
      note: `เทียบ ${lastMonthRange}`,
    },
  ]
})
</script>

<template>
  <div>
    <dl class="grid gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
      <StatCard v-for="metric in metrics" :key="metric.label" v-bind="metric" />
    </dl>
    <p class="mt-2 text-xs text-gray-500 dark:text-gray-400">
      ไม่รวมออเดอร์ที่ยกเลิก ปฏิเสธรับ หรือรับคืน
    </p>
  </div>
</template>
