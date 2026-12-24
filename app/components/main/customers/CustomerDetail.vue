<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import {
  ArrowLeftIcon,
  BanknoteIcon,
  CalendarClockIcon,
  HistoryIcon,
  PackageIcon,
  PhoneIcon,
  ReceiptTextIcon,
  ShoppingBagIcon,
} from '@lucide/vue'
import CardTitle from '@/components/common/CardTitle.vue'
import LoadError from '@/components/common/LoadError.vue'
import StatCard from '@/components/common/StatCard.vue'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/composables/useAuth'
import { ApiError, customerService } from '@/services'
import type { CustomerInsightDetail } from '@/services'
import {
  formatBaht,
  formatDate,
  formatDaysAgo,
  formatNumber,
  formatPhone,
} from '@/utils/format'
import { describeLoadError } from '@/utils/load-error'
import type { LoadErrorInfo } from '@/utils/load-error'
import { orderStatusColor, paymentMethodLabel } from '@/utils/order-status'
import CustomerGroupBadges from './CustomerGroupBadges.vue'

const props = defineProps<{ id: string }>()

const LIST_PATH = '/analytics/customers'

const router = useRouter()
const { user } = useAuth()

const customer = ref<CustomerInsightDetail>()
const error = ref<LoadErrorInfo>()
const loading = ref(false)
let latestRequest = 0

const load = async () => {
  const request = ++latestRequest
  loading.value = true
  customer.value = undefined
  try {
    const { data } = await customerService.get(props.id)
    if (request !== latestRequest) return
    customer.value = data
    error.value = undefined
  } catch (cause) {
    if (request !== latestRequest) return
    error.value =
      cause instanceof ApiError && cause.status === 404
        ? {
            title: 'ไม่พบลูกค้ารายนี้',
            description: 'ลูกค้าอาจอยู่ในองค์กรอื่น หรือไม่ได้ซื้อเกิน 1 ปี',
            canRetry: false,
          }
        : describeLoadError(cause, 'ข้อมูลลูกค้า', 'รายงาน')
  } finally {
    if (request === latestRequest) loading.value = false
  }
}

watch([() => props.id, () => user.value?.org_id], load, { immediate: true })

/** Goes back to the list with its filters when the list was the previous page. */
const goBack = () => {
  const previous = window.history.state?.back
  if (typeof previous === 'string' && previous.split('?')[0] === LIST_PATH) router.back()
  else void router.push(LIST_PATH)
}

const historyNote = computed(() => {
  if (!customer.value) return ''
  const { orders_count: total, orders } = customer.value
  const shown = total > orders.length ? ` แสดง ${formatNumber(orders.length)} รายการล่าสุด` : ''
  return `${formatNumber(total)} ออเดอร์ใน 2 ปีล่าสุด${shown}`
})

const figures = computed(() => {
  if (!customer.value) return []
  const { sales, purchases, average, interval_days: interval } = customer.value
  return [
    {
      label: 'ยอดซื้อรวม',
      icon: BanknoteIcon,
      tone: 'brand' as const,
      value: formatBaht(sales),
      note: '2 ปีล่าสุด',
    },
    {
      label: 'จำนวนครั้งที่ซื้อ',
      icon: ShoppingBagIcon,
      tone: 'blue' as const,
      value: formatNumber(purchases),
      note: 'ออเดอร์วันเดียวกันนับ 1 ครั้ง',
    },
    {
      label: 'เฉลี่ยต่อครั้ง',
      icon: ReceiptTextIcon,
      tone: 'orange' as const,
      value: formatBaht(average),
      note: '2 ปีล่าสุด',
    },
    {
      label: 'รอบซื้อเฉลี่ย',
      icon: CalendarClockIcon,
      tone: 'purple' as const,
      value: interval === null ? '–' : `${formatNumber(interval)} วัน`,
      note: `ซื้อล่าสุด ${formatDaysAgo(customer.value.days_since_last)}`,
    },
  ]
})
</script>

<template>
  <div class="space-y-4 md:space-y-6" :aria-busy="loading">
    <Button variant="ghost" size="sm" class="-ms-3" @click="goBack">
      <ArrowLeftIcon />
      กลับไปรายชื่อลูกค้า
    </Button>

    <LoadError v-if="error" :error="error" :loading="loading" @retry="load" />

    <template v-else-if="customer">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div class="min-w-0">
          <div class="flex flex-wrap items-center gap-2">
            <h1 class="text-xl font-semibold break-words text-gray-800 dark:text-white/90">
              {{ customer.name || '–' }}
            </h1>
            <CustomerGroupBadges :groups="customer.groups" />
          </div>
          <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {{ [customer.province, customer.channel].filter(Boolean).join(' · ') || '–' }}
            · ซื้อครั้งแรก {{ formatDate(customer.first_date) }}
          </p>
        </div>
        <Button as="a" variant="outline" :href="`tel:${customer.mobile}`">
          <PhoneIcon />
          {{ formatPhone(customer.mobile) }}
        </Button>
      </div>

      <dl class="grid gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
        <StatCard v-for="figure in figures" :key="figure.label" v-bind="figure" />
      </dl>

      <div class="grid items-start gap-4 md:gap-6 xl:grid-cols-3">
        <section
          class="rounded-2xl border border-gray-200 bg-white p-5 md:p-6 xl:col-span-2 dark:border-gray-800 dark:bg-white/3"
        >
          <CardTitle title="ประวัติการซื้อ" :note="historyNote" :icon="HistoryIcon" tone="blue" />
          <ul class="mt-2 divide-y divide-gray-100 text-sm dark:divide-gray-800">
            <li
              v-for="order in customer.orders"
              :key="order.id"
              class="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 py-3 sm:grid-cols-[1fr_8rem_12rem_7rem]"
            >
              <span>
                <span class="block font-medium text-gray-800 dark:text-white/90">
                  {{ order.ordercode || '–' }}
                </span>
                <span class="text-xs text-gray-500 dark:text-gray-400">
                  {{ formatDate(order.orderdate) }}
                </span>
              </span>
              <span class="hidden text-gray-500 sm:block dark:text-gray-400">
                {{ paymentMethodLabel(order.payment_method) }}
              </span>
              <Badge
                size="sm"
                :color="orderStatusColor(order.status)"
                class="order-last col-span-2 sm:order-none sm:col-span-1"
              >
                {{ order.status_label || '–' }}
              </Badge>
              <span class="text-end font-medium text-gray-800 tabular-nums dark:text-white/90">
                {{ formatBaht(order.totalamt) }}
              </span>
            </li>
          </ul>
        </section>

        <section
          class="rounded-2xl border border-gray-200 bg-white p-5 md:p-6 dark:border-gray-800 dark:bg-white/3"
        >
          <CardTitle title="สินค้าที่ซื้อบ่อย" :icon="PackageIcon" tone="orange" />
          <ol v-if="customer.products.length" class="mt-2 divide-y divide-gray-100 text-sm dark:divide-gray-800">
            <li
              v-for="product in customer.products"
              :key="product.id"
              class="flex items-start justify-between gap-3 py-3"
            >
              <span class="min-w-0 break-words text-gray-800 dark:text-white/90">
                {{ product.name }}
              </span>
              <span class="shrink-0 text-end text-xs text-gray-500 dark:text-gray-400">
                {{ formatNumber(product.orders) }} ออเดอร์<br />
                {{ formatNumber(product.qty) }} ชิ้น
              </span>
            </li>
          </ol>
          <p v-else class="mt-2 text-sm text-gray-500 dark:text-gray-400">ไม่มีข้อมูลสินค้า</p>
        </section>
      </div>
    </template>

    <div v-else role="status" class="space-y-4 motion-safe:animate-pulse md:space-y-6">
      <span class="sr-only">กำลังโหลดข้อมูลลูกค้า</span>
      <div class="h-12 w-64 rounded-lg bg-gray-200 dark:bg-white/5" />
      <div class="grid gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
        <div v-for="n in 4" :key="n" class="h-31 rounded-2xl bg-gray-200 dark:bg-white/5" />
      </div>
      <div class="h-96 rounded-2xl bg-gray-200 dark:bg-white/5" />
    </div>
  </div>
</template>
