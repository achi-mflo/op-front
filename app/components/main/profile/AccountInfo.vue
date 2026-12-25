<script setup lang="ts">
import { computed } from 'vue'
import { BriefcaseBusinessIcon, CheckIcon, MinusIcon } from '@lucide/vue'
import CardTitle from '@/components/common/CardTitle.vue'
import type { RoleMenu, UserProfile } from '@/services'
import { formatNumber } from '@/utils/format'

const props = defineProps<{ user: UserProfile }>()

const details = computed(() => {
  const { user } = props
  const items = [
    { label: 'ชื่อผู้ใช้', value: user.username },
    { label: 'รหัสพนักงาน', value: user.code },
    { label: 'องค์กร', value: user.org?.name },
    { label: 'บทบาท', value: user.role?.name },
    { label: 'LINE', value: user.line_name },
  ]
  if (user.isemployee !== 'Y') return items
  return [
    ...items,
    { label: 'วันลาคงเหลือ', value: formatNumber(user.leave_balance) },
    { label: 'วันลาป่วยคงเหลือ', value: formatNumber(user.sick_leave_balance) },
  ]
})

const menuLabels: Record<RoleMenu, string> = {
  order: 'ออเดอร์',
  product: 'สินค้า',
  stock: 'คลังสินค้า',
  accounting: 'บัญชี',
  report: 'วิเคราะห์การขาย',
  user: 'ผู้ใช้งาน',
}

const menus = computed(() =>
  (Object.keys(menuLabels) as RoleMenu[]).map((key) => ({
    label: menuLabels[key],
    allowed: props.user.role?.menus[key] ?? false,
  })),
)
</script>

<template>
  <section
    class="min-w-0 rounded-2xl border border-gray-200 bg-white p-5 md:p-6 dark:border-gray-800 dark:bg-white/3"
  >
    <CardTitle
      title="บัญชีและสิทธิ์"
      note="แก้ไขได้โดยผู้ดูแลระบบ"
      :icon="BriefcaseBusinessIcon"
      tone="blue"
    />

    <dl class="mt-6 space-y-3 text-sm">
      <div v-for="item in details" :key="item.label" class="flex justify-between gap-4">
        <dt class="shrink-0 text-gray-500 dark:text-gray-400">{{ item.label }}</dt>
        <dd class="min-w-0 text-end font-medium break-words text-gray-800 dark:text-white/90">
          {{ item.value || '–' }}
        </dd>
      </div>
    </dl>

    <div class="mt-6 border-t border-gray-100 pt-6 dark:border-gray-800">
      <h3 class="text-sm font-semibold text-gray-800 dark:text-white/90">เมนูที่ใช้ได้</h3>
      <ul class="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
        <li
          v-for="menu in menus"
          :key="menu.label"
          class="flex items-center gap-2"
          :class="
            menu.allowed ? 'text-gray-800 dark:text-white/90' : 'text-gray-500 dark:text-gray-400'
          "
        >
          <component
            :is="menu.allowed ? CheckIcon : MinusIcon"
            class="size-4 shrink-0"
            :class="menu.allowed && 'text-success-700 dark:text-success-400'"
            :stroke-width="2"
          />
          {{ menu.label }}
          <span class="sr-only">{{ menu.allowed ? 'ใช้ได้' : 'ใช้ไม่ได้' }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>
