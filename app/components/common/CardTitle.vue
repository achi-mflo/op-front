<script setup lang="ts">
import type { Component } from 'vue'
import { toneClasses } from '@/utils/tone'
import type { Tone } from '@/utils/tone'

withDefaults(defineProps<{ title: string; icon: Component; tone?: Tone; note?: string }>(), {
  tone: 'gray',
  note: undefined,
})
</script>

<template>
  <div class="flex items-center gap-3">
    <span
      class="flex size-9 shrink-0 items-center justify-center rounded-lg"
      :class="toneClasses[tone]"
      aria-hidden="true"
    >
      <component :is="icon" class="size-5" />
    </span>
    <div class="min-w-0">
      <h2 class="text-base font-semibold text-gray-800 dark:text-white/90">{{ title }}</h2>
      <p v-if="note" class="text-xs text-gray-500 dark:text-gray-400">{{ note }}</p>
    </div>
  </div>
</template>
