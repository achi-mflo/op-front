<script setup lang="ts">
import { computed } from 'vue'
import UserAvatar from '@/components/common/UserAvatar.vue'
import { Badge } from '@/components/ui/badge'
import { useAuth } from '@/composables/useAuth'
import AccountInfo from './AccountInfo.vue'
import PersonalInfo from './PersonalInfo.vue'
import SecurityInfo from './SecurityInfo.vue'

const { user } = useAuth()

const positions = computed(() =>
  [
    { label: 'พนักงาน', value: user.value?.isemployee },
    { label: 'ฝ่ายขาย', value: user.value?.isseller },
    { label: 'ฟรีแลนซ์', value: user.value?.isfreelance },
  ].filter(({ value }) => value === 'Y'),
)
</script>

<template>
  <!-- The user is gone for a moment while signing out. -->
  <div v-if="user" class="space-y-4 md:space-y-6">
    <div>
      <h1 class="text-xl font-semibold text-gray-800 dark:text-white/90">โปรไฟล์</h1>
      <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
        ข้อมูลของคุณ สิทธิ์การใช้งาน และความปลอดภัยของบัญชี
      </p>
    </div>

    <section
      aria-label="บัญชีของฉัน"
      class="flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-5 sm:flex-row sm:items-center sm:gap-6 md:p-6 dark:border-gray-800 dark:bg-white/3"
    >
      <UserAvatar :name="user.display_name" :src="user.profile_url" class="size-20 text-3xl" />
      <div class="min-w-0">
        <h2 class="text-xl font-semibold break-words text-gray-800 dark:text-white/90">
          {{ user.display_name }}
        </h2>
        <p class="mt-1 text-sm break-words text-gray-500 dark:text-gray-400">
          {{ [user.role?.name, user.org?.name].filter(Boolean).join(' · ') || user.username }}
        </p>
        <div v-if="positions.length" class="mt-3 flex flex-wrap gap-2">
          <Badge v-for="{ label } in positions" :key="label" size="sm" color="gray">
            {{ label }}
          </Badge>
        </div>
      </div>
    </section>

    <div class="grid items-start gap-4 md:gap-6 xl:grid-cols-3">
      <div class="min-w-0 space-y-4 md:space-y-6 xl:col-span-2">
        <PersonalInfo :user="user" />
        <SecurityInfo />
      </div>
      <AccountInfo :user="user" />
    </div>
  </div>
</template>
