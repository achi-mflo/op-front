<script setup lang="ts">
import { ref, watch } from 'vue'
import { EyeIcon, EyeOffIcon } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { useAuth } from '@/composables/useAuth'
import { useFormValidation } from '@/composables/useFormValidation'
import { ApiError, profileService } from '@/services'
import { describeSaveError } from '@/utils/load-error'
import { MIN_PASSWORD_LENGTH, validatePassword } from './schema'
import type { PasswordValues } from './schema'

const open = defineModel<boolean>('open', { required: true })
const emit = defineEmits<{ changed: [] }>()

const { user } = useAuth()
const isVisible = ref(false)
const saveError = ref('')
const wrongPassword = ref<string>()

const { values, errorOf, touch, reset, handleSubmit, isSubmitting } =
  useFormValidation<PasswordValues>({ current: '', next: '', confirm: '' }, (current) => {
    const errors = validatePassword(current)
    if (current.current && current.current === wrongPassword.value)
      errors.current = 'รหัสผ่านปัจจุบันไม่ถูกต้อง'
    return errors
  })

const fields = [
  { key: 'current', label: 'รหัสผ่านปัจจุบัน', autocomplete: 'current-password' },
  {
    key: 'next',
    label: `รหัสผ่านใหม่ (อย่างน้อย ${MIN_PASSWORD_LENGTH} ตัวอักษร)`,
    autocomplete: 'new-password',
  },
  { key: 'confirm', label: 'รหัสผ่านใหม่อีกครั้ง', autocomplete: 'new-password' },
] as const

// Also on close, so that passwords do not stay in memory.
watch(open, () => {
  reset()
  isVisible.value = false
  saveError.value = ''
  wrongPassword.value = undefined
})

const onSubmit = handleSubmit(async ({ current, next, confirm }) => {
  saveError.value = ''
  try {
    await profileService.updatePassword({
      current_password: current,
      password: next,
      password_confirmation: confirm,
    })
    emit('changed')
    open.value = false
  } catch (error) {
    if (!(error instanceof ApiError)) throw error
    if (error.fieldError('current_password')) wrongPassword.value = current
    else saveError.value = describeSaveError(error)
  }
})
</script>

<template>
  <Dialog v-model:open="open">
    <DialogContent>
      <DialogHeader class="pe-10 text-start">
        <DialogTitle class="text-lg font-semibold text-gray-800 dark:text-white/90">
          เปลี่ยนรหัสผ่าน
        </DialogTitle>
        <DialogDescription class="text-sm text-gray-500 dark:text-gray-400">
          เครื่องนี้ยังใช้งานต่อได้ ส่วนอุปกรณ์อื่นต้องเข้าสู่ระบบใหม่
        </DialogDescription>
      </DialogHeader>

      <form class="space-y-5" novalidate @submit="onSubmit">
        <!-- Tells password managers which account this is. -->
        <input
          type="text"
          autocomplete="username"
          class="hidden"
          :value="user?.username"
          readonly
          tabindex="-1"
          aria-hidden="true"
        />
        <Field
          v-for="field in fields"
          :key="field.key"
          :data-invalid="Boolean(errorOf(field.key))"
          class="gap-1.5"
        >
          <FieldLabel :for="`password-${field.key}`">{{ field.label }}</FieldLabel>
          <Input
            :id="`password-${field.key}`"
            v-model="values[field.key]"
            :type="isVisible ? 'text' : 'password'"
            :autocomplete="field.autocomplete"
            :aria-invalid="errorOf(field.key) ? 'true' : undefined"
            :aria-describedby="`password-${field.key}-error`"
            @blur="touch(field.key)"
          />
          <FieldError
            :id="`password-${field.key}-error`"
            :errors="[{ message: errorOf(field.key) }]"
          />
        </Field>

        <Button type="button" variant="link" @click="isVisible = !isVisible">
          <component :is="isVisible ? EyeOffIcon : EyeIcon" class="me-1.5 size-4" />
          {{ isVisible ? 'ซ่อนรหัสผ่าน' : 'แสดงรหัสผ่าน' }}
        </Button>

        <FieldError v-if="saveError" :errors="[{ message: saveError }]" />

        <DialogFooter class="mx-0 mb-0 p-0">
          <DialogClose as-child>
            <Button type="button" variant="outline" :disabled="isSubmitting">ปิด</Button>
          </DialogClose>
          <Button type="submit" :disabled="isSubmitting">
            {{ isSubmitting ? 'กำลังบันทึก...' : 'เปลี่ยนรหัสผ่าน' }}
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  </Dialog>
</template>
