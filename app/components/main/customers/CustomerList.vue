<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { ChevronLeftIcon, ChevronRightIcon, DownloadIcon, LightbulbIcon } from '@lucide/vue'
import LoadError from '@/components/common/LoadError.vue'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/composables/useAuth'
import { customerService } from '@/services'
import type { CustomerInsights, PageMeta } from '@/services'
import { customerGroups } from '@/utils/customer-group'
import { formatNumber, formatTime } from '@/utils/format'
import { describeLoadError } from '@/utils/load-error'
import type { LoadErrorInfo } from '@/utils/load-error'
import CustomerFilterBar from './CustomerFilterBar.vue'
import CustomerSummary from './CustomerSummary.vue'
import CustomerTable from './CustomerTable.vue'
import { useCustomerFilters } from './useCustomerFilters'

const { user } = useAuth()
const { filters, page, setFilters, setPage } = useCustomerFilters()

const result = ref<CustomerInsights>()
const meta = ref<PageMeta>()
const error = ref<LoadErrorInfo>()
const loading = ref(false)
let latestRequest = 0

const load = async () => {
  const request = ++latestRequest
  loading.value = true
  try {
    const response = await customerService.list(filters.value, page.value)
    if (request !== latestRequest) return
    result.value = response.data
    meta.value = response.meta
    error.value = undefined
  } catch (cause) {
    if (request !== latestRequest) return
    result.value = undefined
    error.value = describeLoadError(cause, 'ข้อมูลลูกค้า', 'รายงาน')
  } finally {
    if (request === latestRequest) loading.value = false
  }
}

watch(
  [() => user.value?.org_id, () => JSON.stringify(filters.value), page],
  ([orgId], [previousOrgId]) => {
    // Never show customers of the previous organization while the new ones load.
    if (orgId !== previousOrgId) result.value = undefined
    void load()
  },
  { immediate: true },
)

const groupHint = computed(() =>
  filters.value.group === 'all' ? undefined : customerGroups[filters.value.group].hint,
)
const hasNarrowedDown = computed(() =>
  Boolean(filters.value.search || filters.value.province || filters.value.channel),
)

const exporting = ref(false)
const exportFailed = ref(false)

const exportCustomers = async () => {
  exporting.value = true
  exportFailed.value = false
  try {
    const url = URL.createObjectURL(await customerService.export(filters.value))
    const link = document.createElement('a')
    link.href = url
    const { group, period, from, to } = filters.value
    link.download = `ลูกค้า-${group}-${from ? `${from}-${to}` : `${period}วัน`}.csv`
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 10_000)
  } catch {
    exportFailed.value = true
  } finally {
    exporting.value = false
  }
}
</script>

<template>
  <div class="space-y-4 md:space-y-6" :aria-busy="loading">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 class="text-xl font-semibold text-gray-800 dark:text-white/90">ลูกค้า</h1>
        <p class="text-sm text-gray-500 dark:text-gray-400">
          ใครซื้อเยอะ ใครซื้อซ้ำ และใครกำลังหายไป
          <template v-if="result">· ข้อมูลเมื่อ {{ formatTime(result.as_of) }} น.</template>
        </p>
      </div>
      <div v-if="meta && result" class="flex flex-col items-end gap-1">
        <Button :disabled="exporting || !meta.total" @click="exportCustomers">
          <DownloadIcon />
          {{ exporting ? 'กำลังส่งออก...' : `ส่งออกรายชื่อ ${formatNumber(meta.total)} คน` }}
        </Button>
        <p v-if="exportFailed" role="alert" class="text-xs text-error-700 dark:text-error-400">
          ส่งออกไม่สำเร็จ ลองใหม่อีกครั้ง
        </p>
        <p v-else class="text-xs text-gray-500 dark:text-gray-400">
          ไฟล์มีเบอร์โทรเต็ม ระบบบันทึกผู้ส่งออก
        </p>
      </div>
    </div>

    <LoadError v-if="error" :error="error" :loading="loading" @retry="load" />

    <template v-else-if="result && meta">
      <CustomerSummary :result="result" />

      <div
        class="rounded-2xl border border-gray-200 bg-white p-5 md:p-6 dark:border-gray-800 dark:bg-white/3"
      >
        <CustomerFilterBar :filters="filters" :result="result" @change="setFilters" />

        <p
          v-if="groupHint"
          class="mt-4 flex items-start gap-2 text-sm text-gray-500 dark:text-gray-400"
        >
          <LightbulbIcon class="size-5 shrink-0 text-orange-500 dark:text-orange-400" />
          {{ groupHint }}
        </p>
        <p
          v-if="result.figures === 'history'"
          class="mt-1 text-sm text-gray-500 dark:text-gray-400"
        >
          จำนวนครั้งและยอดซื้อของกลุ่มนี้รวม 2 ปีล่าสุด
        </p>

        <div :class="{ 'opacity-50': loading }" class="mt-4 transition-opacity">
          <CustomerTable
            v-if="result.customers.length"
            :customers="result.customers"
            :first-rank="(meta.page - 1) * meta.per_page + 1"
          />
          <div v-else class="py-12 text-center">
            <p class="text-sm font-medium text-gray-800 dark:text-white/90">
              {{ hasNarrowedDown ? 'ไม่พบลูกค้าที่ตรงกับตัวกรอง' : 'ยังไม่มีลูกค้าในกลุ่มนี้' }}
            </p>
            <Button
              v-if="hasNarrowedDown"
              variant="outline"
              size="sm"
              class="mt-3"
              @click="setFilters({ search: undefined, province: undefined, channel: undefined })"
            >
              ล้างตัวกรอง
            </Button>
          </div>
        </div>

        <nav
          v-if="meta.last_page > 1"
          aria-label="แบ่งหน้า"
          class="mt-4 flex items-center justify-between gap-3 border-t border-gray-100 pt-4 dark:border-gray-800"
        >
          <Button
            variant="outline"
            size="sm"
            :disabled="loading || meta.page <= 1"
            @click="setPage(meta.page - 1)"
          >
            <ChevronLeftIcon />
            ก่อนหน้า
          </Button>
          <span class="text-sm text-gray-500 dark:text-gray-400">
            หน้า {{ formatNumber(meta.page) }} จาก {{ formatNumber(meta.last_page) }}
          </span>
          <Button
            variant="outline"
            size="sm"
            :disabled="loading || meta.page >= meta.last_page"
            @click="setPage(meta.page + 1)"
          >
            ถัดไป
            <ChevronRightIcon />
          </Button>
        </nav>
      </div>
    </template>

    <div v-else role="status" class="space-y-4 md:space-y-6">
      <p class="text-sm text-gray-500 dark:text-gray-400">
        กำลังรวมประวัติการซื้อ ครั้งแรกอาจใช้เวลาหลายวินาที
      </p>
      <div class="grid gap-4 motion-safe:animate-pulse sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
        <div v-for="n in 4" :key="n" class="h-31 rounded-2xl bg-gray-200 dark:bg-white/5" />
      </div>
      <div class="h-120 rounded-2xl bg-gray-200 motion-safe:animate-pulse dark:bg-white/5" />
    </div>
  </div>
</template>
