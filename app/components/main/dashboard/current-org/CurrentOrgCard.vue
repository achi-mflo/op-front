<script setup lang="ts">
import { computed } from 'vue'
import { Building2Icon } from '@lucide/vue'
import { Badge } from '@/components/ui/badge'
import { useAuth } from '@/composables/useAuth'
import { formatPhone } from '@/utils/format'

const { user } = useAuth()
const org = computed(() => user.value?.org)


const details = computed(() => [
  { label: 'รหัสองค์กร', value: org.value?.code },
  { label: 'เบอร์โทร', value: org.value?.mobileno && formatPhone(org.value.mobileno) },
  { label: 'ที่อยู่', value: org.value?.address },
])
</script>

<template>
  <section
    aria-label="องค์กรที่กำลังใช้งาน"
    class="rounded-2xl border border-gray-200 bg-white p-5 md:p-6 dark:border-gray-800 dark:bg-white/3"
  >
    <div class="flex items-start gap-4">
      <div
        class="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/15 dark:text-brand-400"
      >
        <Building2Icon />
      </div>

      <div class="min-w-0 flex-1">
        <p class="text-sm text-gray-500 dark:text-gray-400">องค์กรที่กำลังใช้งาน</p>
        <template v-if="org">
          <div class="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1">
            <h2 class="text-xl font-semibold break-words text-gray-800 dark:text-white/90">
              {{ org.name }}
            </h2>
            <Badge size="sm" :color="org.isactive === 'Y' ? 'success' : 'gray'">
              {{ org.isactive === 'Y' ? 'ใช้งาน' : 'ปิดใช้งาน' }}
            </Badge>
          </div>
          <p
            v-if="org.description"
            class="mt-1 text-sm break-words text-gray-500 dark:text-gray-400"
          >
            {{ org.description }}
          </p>
        </template>
        <p v-else class="mt-0.5 text-sm text-gray-800 dark:text-white/90">
          บัญชีนี้ยังไม่ได้ผูกกับองค์กร กรุณาติดต่อผู้ดูแลระบบ
        </p>
      </div>
    </div>

    <dl
      v-if="org"
      class="mt-5 grid gap-4 border-t border-gray-100 pt-5 sm:grid-cols-[1fr_1fr_2fr] dark:border-gray-800"
    >
      <div v-for="item in details" :key="item.label" class="min-w-0">
        <dt class="text-xs text-gray-500 dark:text-gray-400">{{ item.label }}</dt>
        <dd class="mt-1 text-sm font-medium break-words text-gray-800 dark:text-white/90">
          {{ item.value || '–' }}
        </dd>
      </div>
    </dl>
  </section>
</template>
