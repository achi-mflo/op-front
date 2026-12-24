<script setup lang="ts">
import { defineAsyncComponent, ref, watch } from 'vue'
import { RefreshCwIcon } from '@lucide/vue'
import LoadError from '@/components/common/LoadError.vue'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/composables/useAuth'
import { dashboardService } from '@/services'
import type { DashboardSummary } from '@/services'
import { describeLoadError } from '@/utils/load-error'
import type { LoadErrorInfo } from '@/utils/load-error'
import { formatTime } from '@/utils/format'
import MetricCards from './MetricCards.vue'
import OverviewSkeleton from './OverviewSkeleton.vue'
import RecentOrders from './RecentOrders.vue'
import StatusSummary from './StatusSummary.vue'

// ApexCharts is large, so it must not hold back the figures.
const TrendChart = defineAsyncComponent(() => import('./TrendChart.vue'))

const { user } = useAuth()

const summary = ref<DashboardSummary>()
const error = ref<LoadErrorInfo>()
const loading = ref(false)
let latestRequest = 0

const load = async () => {
  const request = ++latestRequest
  loading.value = true
  try {
    const { data } = await dashboardService.get()
    if (request !== latestRequest) return
    summary.value = data
    error.value = undefined
  } catch (cause) {
    if (request !== latestRequest) return
    summary.value = undefined
    error.value = describeLoadError(cause, 'ข้อมูลออเดอร์', 'ออเดอร์')
  } finally {
    if (request === latestRequest) loading.value = false
  }
}

// Never show the figures of the previous organization while the new ones load.
watch(
  () => user.value?.org_id,
  (orgId) => {
    summary.value = undefined
    error.value = undefined
    if (orgId) void load()
    else latestRequest++
  },
  { immediate: true },
)
</script>

<template>
  <section v-if="user?.org_id" aria-label="ภาพรวมออเดอร์" :aria-busy="loading">
    <LoadError v-if="error" :error="error" :loading="loading" @retry="load" />

    <div v-else-if="summary" class="space-y-4 md:space-y-6">
      <div class="flex items-center justify-between gap-3">
        <h1 class="text-xl font-semibold text-gray-800 dark:text-white/90">ภาพรวมออเดอร์</h1>
        <Button variant="ghost" size="sm" :disabled="loading" @click="load">
          <RefreshCwIcon :class="{ 'motion-safe:animate-spin': loading }" />
          {{ loading ? 'กำลังโหลด...' : `อัปเดตเมื่อ ${formatTime(summary.as_of)}` }}
        </Button>
      </div>
      <StatusSummary :statuses="summary.statuses" />
      <MetricCards :summary="summary" />
      <TrendChart :days="summary.daily" />
      <RecentOrders :orders="summary.recent_orders" />
    </div>

    <OverviewSkeleton v-else />
  </section>
</template>
