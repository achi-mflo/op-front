<script setup lang="ts">
import { ref, watch } from 'vue'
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
import { FieldError } from '@/components/ui/field'
import { useAuth } from '@/composables/useAuth'
import { ApiError, authService } from '@/services'
import { describeSaveError } from '@/utils/load-error'

const open = defineModel<boolean>('open', { required: true })

const router = useRouter()
const { clearSession } = useAuth()
const isSubmitting = ref(false)
const error = ref('')

watch(open, () => {
  error.value = ''
})

const signOutAll = async () => {
  error.value = ''
  isSubmitting.value = true
  try {
    // Not useAuth().logout(), which hides failures: the other devices would still be signed in.
    await authService.logoutAll()
    clearSession()
    await router.push('/signin')
  } catch (cause) {
    if (!(cause instanceof ApiError)) throw cause
    error.value = describeSaveError(cause)
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <Dialog v-model:open="open">
    <DialogContent>
      <DialogHeader class="pe-10 text-start">
        <DialogTitle class="text-lg font-semibold text-gray-800 dark:text-white/90">
          ออกจากระบบทุกอุปกรณ์?
        </DialogTitle>
        <DialogDescription class="text-sm text-gray-500 dark:text-gray-400">
          ทุกเครื่องที่ใช้บัญชีนี้ รวมถึงเครื่องนี้ ต้องเข้าสู่ระบบใหม่
        </DialogDescription>
      </DialogHeader>
      <FieldError v-if="error" :errors="[{ message: error }]" />
      <DialogFooter class="mx-0 mb-0 p-0">
        <DialogClose as-child>
          <Button type="button" variant="outline" :disabled="isSubmitting">ปิด</Button>
        </DialogClose>
        <Button variant="destructive" :disabled="isSubmitting" @click="signOutAll">
          {{ isSubmitting ? 'กำลังออกจากระบบ...' : 'ออกจากระบบทุกอุปกรณ์' }}
        </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>
