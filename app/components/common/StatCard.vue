<script setup lang="ts">
import { computed } from 'vue'
import type { Component } from 'vue'
import { TrendingDownIcon, TrendingUpIcon } from '@lucide/vue'
import { formatNumber } from '@/utils/format'
import { toneClasses } from '@/utils/tone'
import type { Tone } from '@/utils/tone'

const props = defineProps<{
  label: string
  value: string
  icon: Component
  tone: Tone
  note?: string
  /** Percent, compared with the period named in the note. */
  change?: number
}>()

const changeIcon = computed(() => {
  if (!props.change) return undefined
  return props.change > 0 ? TrendingUpIcon : TrendingDownIcon
})
</script>

<template>
  <div
    class="relative rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3"
  >
    <div>
      <dt class="flex min-h-11 items-center pe-14 text-sm text-gray-500 dark:text-gray-400">{{ label }}</dt>
      <dd class="mt-2 text-2xl font-semibold break-words text-gray-800 dark:text-white/90">
        {{ value }}
      </dd>
      <dd
        v-if="note || change !== undefined"
        class="mt-2 flex flex-wrap items-center gap-x-2 text-xs text-gray-500 dark:text-gray-400"
      >
        <span
          v-if="change !== undefined"
          class="flex items-center gap-1 font-medium"
          :class="{
            'text-success-700 dark:text-success-400': change > 0,
            'text-error-700 dark:text-error-400': change < 0,
          }"
        >
          <component :is="changeIcon" v-if="changeIcon" class="size-4" :stroke-width="2" />
          {{ change > 0 ? '+' : '' }}{{ formatNumber(change) }}%
        </span>
        <span v-if="note">{{ note }}</span>
      </dd>
    </div>
    <span
      class="absolute end-5 top-5 flex size-11 items-center justify-center rounded-xl"
      :class="toneClasses[tone]"
      aria-hidden="true"
    >
      <component :is="icon" class="size-5.5" />
    </span>
  </div>
</template>
