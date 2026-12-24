<script setup lang="ts">
import { computed, defineAsyncComponent, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  BanknoteIcon,
  HeadsetIcon,
  MapPinIcon,
  PackageIcon,
  ReceiptTextIcon,
  ShoppingBagIcon,
  UsersIcon,
} from '@lucide/vue'
import LoadError from '@/components/common/LoadError.vue'
import StatCard from '@/components/common/StatCard.vue'
import { DateRangePicker } from '@/components/ui/date-range-picker'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useAuth } from '@/composables/useAuth'
import { reportService } from '@/services'
import type { ExecutiveSummary, RankedSales } from '@/services'
import { commonPresets, parseRange } from '@/utils/date-range'
import type { DateRange } from '@/utils/date-range'
import {
  formatBaht,
  formatDateRange,
  formatNumber,
  formatShare,
  formatTime,
  percentChange,
} from '@/utils/format'
import { describeLoadError } from '@/utils/load-error'
import type { LoadErrorInfo } from '@/utils/load-error'
import RankedList from './RankedList.vue'
import SalesHeadline from './SalesHeadline.vue'
import SalesSources from './SalesSources.vue'

// ApexCharts is large, so it must not hold back the figures.
const SalesTrendChart = defineAsyncComponent(() => import('./SalesTrendChart.vue'))

const MAX_DAYS = 366
const DEFAULT_PRESET = 'this_month'

const route = useRoute()
const router = useRouter()
const path = route.path
const { user } = useAuth()

const presets = commonPresets()

// The period lives in the URL. Presets are stored by name, so a saved link stays up to date.
const customRange = computed(() =>
  parseRange(route.query.from, route.query.to, { maxDays: MAX_DAYS }),
)
const preset = computed(() =>
  customRange.value
    ? undefined
    : (presets.find(({ key }) => key === route.query.range) ??
      presets.find(({ key }) => key === DEFAULT_PRESET)!),
)
const range = computed<DateRange>(() => customRange.value ?? preset.value!)
const compare = computed(() => (route.query.compare === 'year' ? 'year' : 'previous'))

const navigate = (period: Record<string, string>, nextCompare: string = compare.value) =>
  router.push({
    path,
    query: { ...period, ...(nextCompare === 'year' ? { compare: 'year' } : {}) },
  })

const setPreset = (key: string) => navigate(key === DEFAULT_PRESET ? {} : { range: key })
const setRange = ({ from, to }: DateRange) => navigate({ from, to })
const setCompare = (value: unknown) => {
  if (customRange.value) return navigate({ ...customRange.value }, String(value))
  const key = preset.value!.key
  return navigate(key === DEFAULT_PRESET ? {} : { range: key }, String(value))
}

const summary = ref<ExecutiveSummary>()
const error = ref<LoadErrorInfo>()
const loading = ref(false)
let latestRequest = 0

const load = async () => {
  const request = ++latestRequest
  loading.value = true
  try {
    const { data } = await reportService.executiveSummary({
      from: range.value.from,
      to: range.value.to,
      compare: compare.value,
    })
    if (request !== latestRequest) return
    summary.value = data
    error.value = undefined
  } catch (cause) {
    if (request !== latestRequest) return
    summary.value = undefined
    error.value = describeLoadError(cause, 'สรุปผู้บริหาร', 'รายงาน')
  } finally {
    if (request === latestRequest) loading.value = false
  }
}

watch(
  [() => user.value?.org_id, () => range.value.from, () => range.value.to, compare],
  ([orgId], [previousOrgId]) => {
    if (route.path !== path) return
    // Never show the figures of the previous organization while the new ones load.
    if (orgId !== previousOrgId) summary.value = undefined
    void load()
  },
  { immediate: true },
)

const stats = computed(() => {
  if (!summary.value) return []
  const { current, previous } = summary.value
  const before = (value: string) => `จาก ${value}`
  return [
    {
      label: 'ยอดขาย',
      value: formatBaht(current.sales),
      icon: BanknoteIcon,
      tone: 'brand' as const,
      change: percentChange(current.sales, previous.sales),
      note: before(formatBaht(previous.sales)),
    },
    {
      label: 'ออเดอร์',
      value: formatNumber(current.orders),
      icon: ShoppingBagIcon,
      tone: 'blue' as const,
      change: percentChange(current.orders, previous.orders),
      note: before(formatNumber(previous.orders)),
    },
    {
      label: 'ลูกค้าที่ซื้อ',
      value: formatNumber(current.customers),
      icon: UsersIcon,
      tone: 'purple' as const,
      change: percentChange(current.customers, previous.customers),
      note: before(formatNumber(previous.customers)),
    },
    {
      label: 'ยอดต่อออเดอร์',
      value: formatBaht(current.average_order),
      icon: ReceiptTextIcon,
      tone: 'orange' as const,
      change: percentChange(current.average_order, previous.average_order),
      note: before(formatBaht(previous.average_order)),
    },
  ]
})

const rankBySales = (rows: RankedSales[]) =>
  rows.map((row) => ({
    name: row.name || 'ไม่ระบุ',
    value: row.sales,
    label: formatBaht(row.sales),
    detail: `${formatNumber(row.orders)} ออเดอร์ · ${formatShare(row.sales, summary.value?.current.sales ?? 0)} ของยอดขาย`,
  }))

const provinces = computed(() => rankBySales(summary.value?.provinces ?? []))
const sellers = computed(() => rankBySales(summary.value?.sellers ?? []))
const products = computed(() =>
  (summary.value?.products ?? []).map((product) => ({
    name: product.name,
    value: product.orders,
    label: `${formatNumber(product.orders)} ออเดอร์`,
    detail: `${formatNumber(product.qty)} ชิ้น`,
  })),
)
</script>

<template>
  <div class="space-y-4 md:space-y-6" :aria-busy="loading">
    <div class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 class="text-xl font-semibold text-gray-800 dark:text-white/90">สรุปผู้บริหาร</h1>
        <p class="text-sm text-gray-500 dark:text-gray-400">
          {{ formatDateRange(range.from, range.to) }}
          <template v-if="summary && !loading">
            · ข้อมูลเมื่อ {{ formatTime(summary.as_of) }} น.
          </template>
        </p>
      </div>
      <div class="grid w-full gap-3 sm:w-auto sm:grid-cols-2">
        <DateRangePicker
          class="sm:w-60"
          :range="range"
          :presets="presets"
          :preset="preset?.key"
          :max-days="MAX_DAYS"
          @preset="setPreset"
          @range="setRange"
        />
        <Select :model-value="compare" @update:model-value="setCompare">
          <SelectTrigger aria-label="เทียบกับ" class="sm:w-60"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="previous">เทียบช่วงก่อนหน้า</SelectItem>
            <SelectItem value="year">เทียบปีก่อน</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>

    <LoadError v-if="error" :error="error" :loading="loading" @retry="load" />

    <div
      v-else-if="summary"
      class="space-y-4 transition-opacity md:space-y-6"
      :class="{ 'opacity-50': loading }"
    >
      <SalesHeadline :summary="summary" />

      <div>
        <dl class="grid gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
          <StatCard v-for="stat in stats" :key="stat.label" v-bind="stat" />
        </dl>
        <p class="mt-2 text-xs text-gray-500 dark:text-gray-400">
          ไม่รวมออเดอร์ที่ยกเลิก ปฏิเสธรับ หรือรับคืน
        </p>
      </div>

      <div class="grid items-start gap-4 md:gap-6 xl:grid-cols-3">
        <SalesTrendChart class="min-w-0 xl:col-span-2" :summary="summary" />
        <SalesSources :summary="summary" />
      </div>

      <div class="grid items-start gap-4 md:gap-6 xl:grid-cols-3">
        <RankedList
          title="สินค้าขายดี"
          note="เรียงตามจำนวนออเดอร์"
          :icon="PackageIcon"
          tone="blue"
          :items="products"
        />
        <RankedList
          title="จังหวัดที่ซื้อมากสุด"
          note="เรียงตามยอดขาย"
          :icon="MapPinIcon"
          tone="orange"
          :items="provinces"
        />
        <RankedList
          title="พนักงานขายยอดสูงสุด"
          note="เรียงตามยอดขาย"
          :icon="HeadsetIcon"
          tone="purple"
          :items="sellers"
        />
      </div>
    </div>

    <div v-else role="status" class="space-y-4 md:space-y-6">
      <p class="text-sm text-gray-500 dark:text-gray-400">
        กำลังสรุปยอดขาย ช่วงที่ยาวอาจใช้เวลาหลายวินาที
      </p>
      <div class="space-y-4 motion-safe:animate-pulse md:space-y-6">
        <div class="h-22 rounded-2xl bg-gray-200 dark:bg-white/5" />
        <div class="grid gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
          <div v-for="n in 4" :key="n" class="h-31 rounded-2xl bg-gray-200 dark:bg-white/5" />
        </div>
        <div class="h-96 rounded-2xl bg-gray-200 dark:bg-white/5" />
      </div>
    </div>
  </div>
</template>
