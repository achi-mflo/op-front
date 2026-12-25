<script setup lang="ts">
import { ref } from 'vue'
import { CircleCheckIcon, ShieldCheckIcon } from '@lucide/vue'
import CardTitle from '@/components/common/CardTitle.vue'
import { Button } from '@/components/ui/button'
import ChangePasswordDialog from './ChangePasswordDialog.vue'
import SignOutAllDialog from './SignOutAllDialog.vue'

const isPasswordOpen = ref(false)
const isSignOutOpen = ref(false)
const isPasswordChanged = ref(false)

const openPassword = () => {
  isPasswordChanged.value = false
  isPasswordOpen.value = true
}
</script>

<template>
  <section
    class="rounded-2xl border border-gray-200 bg-white p-5 md:p-6 dark:border-gray-800 dark:bg-white/3"
  >
    <CardTitle title="ความปลอดภัย" :icon="ShieldCheckIcon" tone="brand" />

    <div class="mt-3 divide-y divide-gray-100 dark:divide-gray-800">
      <div class="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 class="text-sm font-medium text-gray-800 dark:text-white/90">รหัสผ่าน</h3>
          <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
            เมื่อเปลี่ยนแล้ว อุปกรณ์อื่นต้องเข้าสู่ระบบใหม่
          </p>
          <p role="status" class="text-sm text-success-700 dark:text-success-400">
            <span v-if="isPasswordChanged" class="mt-2 flex items-center gap-2">
              <CircleCheckIcon class="size-4 shrink-0" :stroke-width="2" />
              เปลี่ยนรหัสผ่านแล้ว
            </span>
          </p>
        </div>
        <Button variant="outline" @click="openPassword">เปลี่ยนรหัสผ่าน</Button>
      </div>
      <div class="flex flex-col gap-3 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 class="text-sm font-medium text-gray-800 dark:text-white/90">อุปกรณ์ที่เข้าสู่ระบบ</h3>
          <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
            ใช้เมื่อทำอุปกรณ์หาย หรือลืมออกจากระบบที่เครื่องอื่น
          </p>
        </div>
        <Button variant="outline" @click="isSignOutOpen = true">ออกจากระบบทุกอุปกรณ์</Button>
      </div>
    </div>

    <ChangePasswordDialog v-model:open="isPasswordOpen" @changed="isPasswordChanged = true" />
    <SignOutAllDialog v-model:open="isSignOutOpen" />
  </section>
</template>
