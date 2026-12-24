<script setup lang="ts">
import { computed } from 'vue'
import type { Component } from 'vue'
import CardTitle from '@/components/common/CardTitle.vue'
import { toneBarClasses } from '@/utils/tone'
import type { Tone } from '@/utils/tone'

const props = defineProps<{
  title: string
  note: string
  icon: Component
  tone: Tone
  items: { name: string; value: number; label: string; detail: string }[]
}>()

const highest = computed(() => Math.max(...props.items.map(({ value }) => value), 0))
</script>

<template>
  <section
    class="rounded-2xl border border-gray-200 bg-white p-5 md:p-6 dark:border-gray-800 dark:bg-white/3"
  >
    <CardTitle :title="title" :note="note" :icon="icon" :tone="tone" />
    <ol v-if="items.length" class="mt-4 space-y-4 text-sm">
      <li v-for="(item, index) in items" :key="index">
        <div class="flex items-start justify-between gap-3">
          <span class="min-w-0 break-words text-gray-800 dark:text-white/90">
            <span class="text-gray-500 dark:text-gray-400">{{ index + 1 }}.</span>
            {{ item.name }}
          </span>
          <span class="shrink-0 font-medium text-gray-800 dark:text-white/90">{{ item.label }}</span>
        </div>
        <div class="mt-1.5 h-1.5 rounded-full bg-gray-100 dark:bg-white/5" aria-hidden="true">
          <div
            class="h-full rounded-full"
            :class="toneBarClasses[tone]"
            :style="{ width: `${highest ? (item.value / highest) * 100 : 0}%` }"
          />
        </div>
        <span class="mt-1 block text-xs text-gray-500 dark:text-gray-400">{{ item.detail }}</span>
      </li>
    </ol>
    <p v-else class="py-8 text-center text-sm text-gray-500 dark:text-gray-400">
      ไม่มีข้อมูลในช่วงนี้
    </p>
  </section>
</template>
