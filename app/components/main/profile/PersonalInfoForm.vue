<script setup lang="ts">
import { onMounted, reactive, ref } from 'vue'
import { Button } from '@/components/ui/button'
import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { useAuth } from '@/composables/useAuth'
import { useFormValidation } from '@/composables/useFormValidation'
import { ApiError, profileService } from '@/services'
import type { UserProfile } from '@/services'
import { thaiToday } from '@/utils/date-range'
import { describeSaveError } from '@/utils/load-error'
import { validatePersonalInfo } from './schema'
import type { PersonalInfoValues } from './schema'

const props = defineProps<{ user: UserProfile }>()
const emit = defineEmits<{ saved: []; cancel: [] }>()

const { setUser } = useAuth()
const today = thaiToday().toString()
const form = ref<HTMLFormElement | null>(null)
const saveError = ref('')
/** Values the API turned down, with the reason. The message goes once the value changes. */
const rejected = reactive<Partial<Record<keyof PersonalInfoValues, string>>>({})

const { values, errorOf, touch, handleSubmit, isSubmitting } =
  useFormValidation<PersonalInfoValues>(
    {
      fullname: props.user.fullname ?? '',
      name: props.user.name,
      mobileno: props.user.mobileno ?? '',
      birthday: props.user.birthday ?? '',
    },
    (current) => validatePersonalInfo(current, today),
  )

const fields = [
  { key: 'fullname', label: 'ชื่อ-นามสกุล', attrs: { autocomplete: 'name', maxlength: 255 } },
  { key: 'name', label: 'ชื่อเรียก', attrs: { autocomplete: 'nickname', maxlength: 150 } },
  {
    key: 'mobileno',
    label: 'เบอร์โทร',
    note: 'ไม่เปลี่ยนชื่อผู้ใช้ที่ใช้เข้าสู่ระบบ',
    attrs: { type: 'tel', inputmode: 'tel', autocomplete: 'tel-national' },
  },
  { key: 'birthday', label: 'วันเกิด', attrs: { type: 'date', max: today, autocomplete: 'bday' } },
] as const

const messageOf = (key: keyof PersonalInfoValues) =>
  errorOf(key) ??
  (rejected[key] !== undefined && rejected[key] === values[key]
    ? 'ระบบไม่รับข้อมูลนี้ ตรวจสอบแล้วลองใหม่'
    : undefined)

const onSubmit = handleSubmit(async (data) => {
  saveError.value = ''
  try {
    const { data: profile } = await profileService.update({
      fullname: data.fullname.trim() || null,
      name: data.name.trim(),
      mobileno: data.mobileno.replace(/\D/g, '') || null,
      birthday: data.birthday || null,
    })
    setUser(profile)
    emit('saved')
  } catch (error) {
    if (!(error instanceof ApiError)) throw error
    saveError.value = describeSaveError(error)
    for (const { key } of fields) rejected[key] = error.fieldError(key) ? data[key] : undefined
  }
})

onMounted(() => form.value?.querySelector('input')?.focus())
</script>

<template>
  <form ref="form" novalidate @submit="onSubmit">
    <div class="grid gap-5 sm:grid-cols-2">
      <Field
        v-for="field in fields"
        :key="field.key"
        :data-invalid="Boolean(messageOf(field.key))"
        class="gap-1.5"
      >
        <FieldLabel :for="`profile-${field.key}`">
          {{ field.label }}
          <span v-if="field.key === 'name'" class="text-error-600 dark:text-error-400">*</span>
        </FieldLabel>
        <Input
          :id="`profile-${field.key}`"
          v-model="values[field.key]"
          v-bind="field.attrs"
          class="dark:scheme-dark"
          :aria-required="field.key === 'name'"
          :aria-invalid="messageOf(field.key) ? 'true' : undefined"
          :aria-describedby="`profile-${field.key}-note`"
          @blur="touch(field.key)"
        />
        <div :id="`profile-${field.key}-note`">
          <FieldError v-if="messageOf(field.key)" :errors="[{ message: messageOf(field.key) }]" />
          <FieldDescription v-else-if="'note' in field" class="text-xs">
            {{ field.note }}
          </FieldDescription>
        </div>
      </Field>
    </div>

    <FieldError v-if="saveError" class="mt-5" :errors="[{ message: saveError }]" />

    <div class="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
      <Button type="button" variant="outline" :disabled="isSubmitting" @click="emit('cancel')">
        ยกเลิกการแก้ไข
      </Button>
      <Button type="submit" :disabled="isSubmitting">
        {{ isSubmitting ? 'กำลังบันทึก...' : 'บันทึกข้อมูล' }}
      </Button>
    </div>
  </form>
</template>
