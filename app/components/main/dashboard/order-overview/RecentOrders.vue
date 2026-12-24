<script setup lang="ts">
import { ShoppingBagIcon } from '@lucide/vue'
import CardTitle from '@/components/common/CardTitle.vue'
import { Badge } from '@/components/ui/badge'
import type { DashboardOrder } from '@/services'
import { formatBaht, formatDate } from '@/utils/format'
import { orderStatusColor, paymentMethodLabel } from '@/utils/order-status'

defineProps<{ orders: DashboardOrder[] }>()
</script>

<template>
  <div
    class="rounded-2xl border border-gray-200 bg-white p-5 md:p-6 dark:border-gray-800 dark:bg-white/3"
  >
    <CardTitle title="ออเดอร์ล่าสุด" :icon="ShoppingBagIcon" tone="blue" />

    <p v-if="!orders.length" class="py-8 text-center text-sm text-gray-500 dark:text-gray-400">
      ยังไม่มีออเดอร์ตั้งแต่เดือนที่แล้ว
    </p>

    <template v-else>
      <ul class="mt-2 divide-y divide-gray-100 md:hidden dark:divide-gray-800">
        <li v-for="order in orders" :key="order.id" class="flex flex-col gap-1 py-3 text-sm">
          <div class="flex items-center justify-between gap-3">
            <span class="font-medium text-gray-800 dark:text-white/90">
              {{ order.ordercode || '–' }}
            </span>
            <span class="font-medium text-gray-800 tabular-nums dark:text-white/90">
              {{ formatBaht(order.totalamt) }}
            </span>
          </div>
          <span class="break-words text-gray-500 dark:text-gray-400">
            {{ order.customer_name || '–' }}
          </span>
          <div class="flex items-center justify-between gap-3">
            <span class="text-xs text-gray-500 dark:text-gray-400">
              {{ formatDate(order.orderdate) }} · {{ paymentMethodLabel(order.payment_method) }}
            </span>
            <Badge size="sm" :color="orderStatusColor(order.status)">
              {{ order.status_label || '–' }}
            </Badge>
          </div>
        </li>
      </ul>

      <table class="mt-2 hidden w-full text-sm md:table">
        <thead class="text-xs text-gray-500 dark:text-gray-400">
          <tr class="border-b border-gray-100 dark:border-gray-800">
            <th class="py-3 pe-4 text-start font-medium">เลขที่</th>
            <th class="py-3 pe-4 text-start font-medium">วันที่</th>
            <th class="py-3 pe-4 text-start font-medium">ลูกค้า</th>
            <th class="py-3 pe-4 text-start font-medium">ชำระเงิน</th>
            <th class="py-3 pe-4 text-end font-medium">ยอดเงิน</th>
            <th class="py-3 text-start font-medium">สถานะ</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-100 text-gray-500 dark:divide-gray-800 dark:text-gray-400">
          <tr v-for="order in orders" :key="order.id" class="h-12">
            <td class="pe-4 font-medium text-gray-800 dark:text-white/90">
              {{ order.ordercode || '–' }}
            </td>
            <td class="pe-4 whitespace-nowrap">{{ formatDate(order.orderdate) }}</td>
            <td class="pe-4 text-gray-800 dark:text-white/90">{{ order.customer_name || '–' }}</td>
            <td class="pe-4">{{ paymentMethodLabel(order.payment_method) }}</td>
            <td class="pe-4 text-end text-gray-800 dark:text-white/90">
              {{ formatBaht(order.totalamt) }}
            </td>
            <td>
              <Badge size="sm" :color="orderStatusColor(order.status)">
                {{ order.status_label || '–' }}
              </Badge>
            </td>
          </tr>
        </tbody>
      </table>
    </template>
  </div>
</template>
