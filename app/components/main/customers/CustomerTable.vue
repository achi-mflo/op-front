<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { CustomerInsight } from '@/services'
import { formatBaht, formatDate, formatDaysAgo, formatNumber } from '@/utils/format'
import CustomerGroupBadges from './CustomerGroupBadges.vue'

defineProps<{ customers: CustomerInsight[]; firstRank: number }>()

const detailPath = (customer: CustomerInsight) => `/analytics/customers/${customer.id}`
const place = (customer: CustomerInsight) =>
  [customer.province, customer.channel].filter(Boolean).join(' · ') || '–'
</script>

<template>
  <ul class="divide-y divide-gray-100 lg:hidden dark:divide-gray-800">
    <li v-for="(customer, index) in customers" :key="customer.id">
      <RouterLink :to="detailPath(customer)" class="flex flex-col gap-1 py-3 text-sm">
        <span class="flex items-start justify-between gap-3">
          <span class="min-w-0 font-medium break-words text-gray-800 dark:text-white/90">
            {{ formatNumber(firstRank + index) }}. {{ customer.name || '–' }}
          </span>
          <span class="shrink-0 font-medium text-gray-800 tabular-nums dark:text-white/90">
            {{ formatBaht(customer.sales) }}
          </span>
        </span>
        <span class="flex justify-between gap-3 text-gray-500 dark:text-gray-400">
          <span>{{ customer.mobile }}</span>
          <span>ซื้อ {{ formatNumber(customer.purchases) }} ครั้ง</span>
        </span>
        <span class="text-xs text-gray-500 dark:text-gray-400">
          {{ place(customer) }} · ซื้อล่าสุด {{ formatDaysAgo(customer.days_since_last) }}
        </span>
        <CustomerGroupBadges :groups="customer.groups" />
      </RouterLink>
    </li>
  </ul>

  <table class="hidden w-full text-sm lg:table">
    <thead class="text-xs text-gray-500 dark:text-gray-400">
      <tr class="border-b border-gray-100 dark:border-gray-800">
        <th class="py-3 pe-4 text-end font-medium">อันดับ</th>
        <th class="py-3 pe-4 text-start font-medium">ลูกค้า</th>
        <th class="py-3 pe-4 text-start font-medium">จังหวัด · ช่องทาง</th>
        <th class="py-3 pe-4 text-end font-medium">ซื้อ (ครั้ง)</th>
        <th class="py-3 pe-4 text-end font-medium">ยอดซื้อ</th>
        <th class="py-3 pe-4 text-end font-medium">เฉลี่ยต่อครั้ง</th>
        <th class="py-3 text-start font-medium">ซื้อล่าสุด</th>
      </tr>
    </thead>
    <tbody class="divide-y divide-gray-100 text-gray-500 dark:divide-gray-800 dark:text-gray-400">
      <tr v-for="(customer, index) in customers" :key="customer.id">
        <td class="py-3 pe-4 text-end">{{ formatNumber(firstRank + index) }}</td>
        <td class="max-w-80 py-3 pe-4">
          <span class="flex flex-wrap items-center gap-x-2 gap-y-1">
            <RouterLink
              :to="detailPath(customer)"
              class="font-medium break-words text-gray-800 underline-offset-4 hover:underline dark:text-white/90"
            >
              {{ customer.name || '–' }}
            </RouterLink>
            <CustomerGroupBadges :groups="customer.groups" />
          </span>
          <span class="text-xs">{{ customer.mobile }}</span>
        </td>
        <td class="py-3 pe-4">{{ place(customer) }}</td>
        <td class="py-3 pe-4 text-end text-gray-800 dark:text-white/90">
          {{ formatNumber(customer.purchases) }}
        </td>
        <td class="py-3 pe-4 text-end font-medium text-gray-800 dark:text-white/90">
          {{ formatBaht(customer.sales) }}
        </td>
        <td class="py-3 pe-4 text-end">{{ formatBaht(customer.average) }}</td>
        <td class="py-3 whitespace-nowrap">
          <span class="block">{{ formatDate(customer.last_date) }}</span>
          <span class="text-xs">{{ formatDaysAgo(customer.days_since_last) }}</span>
        </td>
      </tr>
    </tbody>
  </table>
</template>
