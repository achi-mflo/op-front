<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import { CircleCheckIcon, PencilIcon, UserRoundIcon } from '@lucide/vue'
import CardTitle from '@/components/common/CardTitle.vue'
import { Button } from '@/components/ui/button'
import type { UserProfile } from '@/services'
import { formatDate, formatPhone } from '@/utils/format'
import PersonalInfoForm from './PersonalInfoForm.vue'

const props = defineProps<{ user: UserProfile }>()

const isEditing = ref(false)
const isSaved = ref(false)
const editButton = ref<{ $el: HTMLElement } | null>(null)

const details = computed(() => [
  { label: 'ชื่อ-นามสกุล', value: props.user.fullname },
  { label: 'ชื่อเรียก', value: props.user.name },
  { label: 'เบอร์โทร', value: props.user.mobileno && formatPhone(props.user.mobileno) },
  { label: 'วันเกิด', value: props.user.birthday && formatDate(props.user.birthday) },
])

const edit = () => {
  isSaved.value = false
  isEditing.value = true
}

const closeForm = async (saved: boolean) => {
  isEditing.value = false
  isSaved.value = saved
  await nextTick()
  editButton.value?.$el.focus()
}
</script>

<template>
  <section
    class="rounded-2xl border border-gray-200 bg-white p-5 md:p-6 dark:border-gray-800 dark:bg-white/3"
  >
    <div class="flex items-center justify-between gap-3">
      <CardTitle title="ข้อมูลส่วนตัว" :icon="UserRoundIcon" tone="purple" />
      <Button v-if="!isEditing" ref="editButton" variant="outline" size="sm" @click="edit">
        <PencilIcon class="size-4" />
        แก้ไข
      </Button>
    </div>

    <PersonalInfoForm
      v-if="isEditing"
      class="mt-6"
      :user="user"
      @saved="closeForm(true)"
      @cancel="closeForm(false)"
    />
    <dl v-else class="mt-6 grid gap-5 sm:grid-cols-2">
      <div v-for="item in details" :key="item.label" class="min-w-0">
        <dt class="text-xs text-gray-500 dark:text-gray-400">{{ item.label }}</dt>
        <dd class="mt-1 text-sm font-medium break-words text-gray-800 dark:text-white/90">
          {{ item.value || '–' }}
        </dd>
      </div>
    </dl>

    <p role="status" class="text-sm text-success-700 dark:text-success-400">
      <span v-if="isSaved" class="mt-5 flex items-center gap-2">
        <CircleCheckIcon class="size-4 shrink-0" :stroke-width="2" />
        บันทึกข้อมูลส่วนตัวแล้ว
      </span>
    </p>
  </section>
</template>
