<script setup lang="ts">
import { computed } from 'vue'
import { formatBaht, formatShare } from '@/utils/format'

const props = defineProps<{
  parts: { label: string; value: number; note: string; colorClass: string }[]
}>()

const total = computed(() => props.parts.reduce((sum, part) => sum + part.value, 0))
</script>

<template>
  <div>
    <div class="flex h-2 gap-0.5 overflow-hidden rounded-full" aria-hidden="true">
      <span
        v-for="part in parts.filter(({ value }) => value > 0)"
        :key="part.label"
        :class="part.colorClass"
        :style="{ flexGrow: part.value, flexBasis: 0 }"
      />
      <span v-if="!total" class="flex-1 bg-gray-100 dark:bg-white/5" />
    </div>
    <dl class="mt-3 space-y-2 text-sm">
      <div v-for="part in parts" :key="part.label" class="flex items-start gap-2">
        <span class="mt-1.5 size-2.5 shrink-0 rounded-full" :class="part.colorClass" />
        <dt class="flex-1 text-gray-800 dark:text-white/90">
          {{ part.label }}
          <span class="block text-xs text-gray-500 dark:text-gray-400">{{ part.note }}</span>
        </dt>
        <dd class="text-end font-medium text-gray-800 dark:text-white/90">
          {{ formatShare(part.value, total) }}
          <span class="block text-xs font-normal text-gray-500 dark:text-gray-400">
            {{ formatBaht(part.value) }}
          </span>
        </dd>
      </div>
    </dl>
  </div>
</template>
