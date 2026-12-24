<script setup lang="ts">
import { ClipboardListIcon } from '@lucide/vue'
import CardTitle from '@/components/common/CardTitle.vue'
import { Badge } from '@/components/ui/badge'
import type { DashboardStatus } from '@/services'
import { formatNumber } from '@/utils/format'
import { orderStatusColor } from '@/utils/order-status'

defineProps<{ statuses: DashboardStatus[] }>()
</script>

<template>
  <div
    class="rounded-2xl border border-gray-200 bg-white p-5 md:p-6 dark:border-gray-800 dark:bg-white/3"
  >
    <CardTitle
      title="สถานะออเดอร์"
      note="30 วันล่าสุด"
      :icon="ClipboardListIcon"
      tone="orange"
    />
    <dl v-if="statuses.length" class="mt-4 flex flex-wrap gap-x-8 gap-y-4">
      <div v-for="item in statuses" :key="item.status" class="flex flex-col gap-1">
        <dt>
          <Badge size="sm" :color="orderStatusColor(item.status)">
            {{ item.label || 'ไม่ระบุสถานะ' }}
          </Badge>
        </dt>
        <dd class="text-xl font-semibold text-gray-800 dark:text-white/90">
          {{ formatNumber(item.orders) }}
        </dd>
      </div>
    </dl>
    <p v-else class="mt-2 text-sm text-gray-800 dark:text-white/90">
      ยังไม่มีออเดอร์ใน 30 วันล่าสุด
    </p>
  </div>
</template>
