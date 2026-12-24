<script setup lang="ts">
import { computed } from 'vue'
import { MinusIcon, TrendingDownIcon, TrendingUpIcon } from '@lucide/vue'
import type { ExecutiveSummary } from '@/services'
import { formatDateRange, formatNumber, formatShare, percentChange } from '@/utils/format'

const props = defineProps<{ summary: ExecutiveSummary }>()

const describe = (change: number) =>
  change === 0
    ? 'เท่าเดิม'
    : `${change > 0 ? 'เพิ่มขึ้น' : 'ลดลง'} ${formatNumber(Math.abs(change))}%`

const headline = computed(() => {
  const { current, previous } = props.summary
  const compared = formatDateRange(previous.from, previous.to)
  const change = percentChange(current.sales, previous.sales)
  if (!current.orders) return { title: 'ไม่มียอดขายในช่วงนี้', text: `ช่วงที่เทียบคือ ${compared}` }
  if (change === undefined) {
    return { title: 'ยังเทียบไม่ได้', text: `ไม่มียอดขายในช่วง ${compared}` }
  }

  const orders = percentChange(current.orders, previous.orders) ?? 0
  const average = percentChange(current.average_order, previous.average_order) ?? 0
  const link = orders * average < 0 ? 'แต่' : 'และ'
  return {
    change,
    title: `ยอดขาย${describe(change)} เทียบ ${compared}`,
    text: `จำนวนออเดอร์${describe(orders)} ${link}ยอดต่อออเดอร์${describe(average)} ลูกค้าใหม่สร้างยอด ${formatShare(current.new_sales, current.sales)}`,
  }
})

const look = computed(() => {
  const change = headline.value.change ?? 0
  if (change > 0) {
    return {
      icon: TrendingUpIcon,
      box: 'border-brand-200 bg-brand-50 dark:border-brand-500/30 dark:bg-brand-500/10',
      tile: 'bg-brand-500 text-white',
    }
  }
  if (change < 0) {
    return {
      icon: TrendingDownIcon,
      box: 'border-orange-200 bg-orange-50 dark:border-orange-500/30 dark:bg-orange-500/10',
      tile: 'bg-orange-600 text-white',
    }
  }
  return {
    icon: MinusIcon,
    box: 'border-gray-200 bg-white dark:border-gray-800 dark:bg-white/3',
    tile: 'bg-gray-100 text-gray-600 dark:bg-white/5 dark:text-gray-400',
  }
})
</script>

<template>
  <div class="flex items-center gap-4 rounded-2xl border p-5" :class="look.box">
    <span
      class="flex size-12 shrink-0 items-center justify-center rounded-xl"
      :class="look.tile"
      aria-hidden="true"
    >
      <component :is="look.icon" class="size-6" />
    </span>
    <div class="min-w-0">
      <p class="text-base font-semibold text-gray-800 dark:text-white/90">{{ headline.title }}</p>
      <p class="mt-0.5 text-sm text-gray-600 dark:text-gray-300">{{ headline.text }}</p>
    </div>
  </div>
</template>
