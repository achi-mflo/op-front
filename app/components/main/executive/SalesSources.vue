<script setup lang="ts">
import { computed } from 'vue'
import { CircleXIcon, UserRoundPlusIcon, WalletIcon } from '@lucide/vue'
import CardTitle from '@/components/common/CardTitle.vue'
import type { ExecutiveSummary } from '@/services'
import { formatBaht, formatNumber, formatShare } from '@/utils/format'
import { paymentMethodLabel } from '@/utils/order-status'
import ShareBar from './ShareBar.vue'

const props = defineProps<{ summary: ExecutiveSummary }>()

const customers = computed(() => {
  const { current } = props.summary
  return [
    {
      label: 'ลูกค้าเก่า',
      value: current.sales - current.new_sales,
      note: 'เคยซื้อใน 1 ปีก่อนหน้า',
      colorClass: 'bg-brand-500 dark:bg-[#3aa337]',
    },
    {
      label: 'ลูกค้าใหม่',
      value: current.new_sales,
      note: `${formatNumber(current.new_customers)} คน`,
      colorClass: 'bg-theme-purple-500',
    },
  ]
})

const paymentColors = ['bg-orange-500', 'bg-blue-light-600', 'bg-gray-400']
const payments = computed(() =>
  props.summary.payments.map((payment, index) => ({
    label: payment.name ? paymentMethodLabel(payment.name) : 'ไม่ระบุ',
    value: payment.sales,
    note: `${formatNumber(payment.orders)} ออเดอร์`,
    // Each method keeps its color, whichever sells more.
    colorClass:
      { cod: paymentColors[0], transfer: paymentColors[1] }[payment.name ?? ''] ??
      paymentColors[Math.min(index + 2, 2)]!,
  })),
)

const voidRate = (totals: ExecutiveSummary['current']) =>
  formatShare(totals.voided_orders, totals.orders + totals.voided_orders)
</script>

<template>
  <section
    class="space-y-6 rounded-2xl border border-gray-200 bg-white p-5 md:p-6 dark:border-gray-800 dark:bg-white/3"
  >
    <div class="space-y-4">
      <CardTitle title="ยอดขายมาจากใคร" :icon="UserRoundPlusIcon" tone="purple" />
      <ShareBar :parts="customers" />
    </div>
    <div class="space-y-4 border-t border-gray-100 pt-6 dark:border-gray-800">
      <CardTitle title="วิธีชำระเงิน" :icon="WalletIcon" tone="orange" />
      <ShareBar v-if="payments.length" :parts="payments" />
      <p v-else class="text-sm text-gray-500 dark:text-gray-400">ไม่มีข้อมูลในช่วงนี้</p>
    </div>
    <div
      class="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-6 dark:border-gray-800"
    >
      <CardTitle
        title="ยกเลิกและรับคืน"
        :note="`${formatNumber(summary.current.voided_orders)} ออเดอร์ ${formatBaht(summary.current.voided_sales)}`"
        :icon="CircleXIcon"
        tone="red"
      />
      <p class="text-end">
        <span class="block text-xl font-semibold text-gray-800 dark:text-white/90">
          {{ voidRate(summary.current) }}
        </span>
        <span class="text-xs text-gray-500 dark:text-gray-400">
          ช่วงที่เทียบ {{ voidRate(summary.previous) }}
        </span>
      </p>
    </div>
  </section>
</template>
