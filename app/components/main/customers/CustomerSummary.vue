<script setup lang="ts">
import { computed } from 'vue'
import { BanknoteIcon, BellRingIcon, RepeatIcon, UsersIcon } from '@lucide/vue'
import StatCard from '@/components/common/StatCard.vue'
import type { CustomerInsights } from '@/services'
import { formatBaht, formatNumber, formatShare } from '@/utils/format'

const props = defineProps<{ result: CustomerInsights }>()

const cards = computed(() => {
  const { summary, groups } = props.result
  return [
    {
      label: 'ลูกค้าที่ซื้อ',
      icon: UsersIcon,
      tone: 'purple' as const,
      value: formatNumber(summary.customers),
      note: `ยอดรวม ${formatBaht(summary.sales)}`,
    },
    {
      label: 'อัตราซื้อซ้ำ',
      icon: RepeatIcon,
      tone: 'blue' as const,
      value: formatShare(summary.repeat_customers, summary.customers),
      note: `${formatNumber(summary.repeat_customers)} คน สร้างยอด ${formatShare(summary.repeat_sales, summary.sales)}`,
    },
    {
      label: 'ยอดซื้อต่อคน',
      icon: BanknoteIcon,
      tone: 'orange' as const,
      value: formatBaht(summary.sales_per_customer),
      note: 'เฉลี่ยในช่วงที่เลือก',
    },
    {
      label: 'ลูกค้าเสี่ยงหาย',
      icon: BellRingIcon,
      tone: 'red' as const,
      value: formatNumber(groups.find(({ key }) => key === 'at_risk')?.customers ?? 0),
      note: 'เงียบไปนานกว่ารอบซื้อปกติ',
    },
  ]
})
</script>

<template>
  <dl class="grid gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
    <StatCard v-for="card in cards" :key="card.label" v-bind="card" />
  </dl>
</template>
