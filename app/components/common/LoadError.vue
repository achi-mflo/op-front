<script setup lang="ts">
import { Button } from '@/components/ui/button'
import type { LoadErrorInfo } from '@/utils/load-error'

defineProps<{ error: LoadErrorInfo; loading?: boolean }>()
defineEmits<{ retry: [] }>()
</script>

<template>
  <div
    role="alert"
    class="flex flex-col items-center gap-1 rounded-2xl border border-gray-200 bg-white px-5 py-12 text-center dark:border-gray-800 dark:bg-white/3"
  >
    <h2 class="text-base font-semibold text-gray-800 dark:text-white/90">{{ error.title }}</h2>
    <p class="text-sm text-gray-500 dark:text-gray-400">{{ error.description }}</p>
    <Button
      v-if="error.canRetry"
      variant="outline"
      class="mt-4"
      :disabled="loading"
      @click="$emit('retry')"
    >
      {{ loading ? 'กำลังโหลด...' : 'ลองใหม่' }}
    </Button>
  </div>
</template>
