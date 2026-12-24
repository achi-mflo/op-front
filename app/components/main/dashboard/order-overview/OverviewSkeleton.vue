<template>
  <div role="status" class="space-y-4 motion-safe:animate-pulse md:space-y-6">
    <span class="sr-only">กำลังโหลดข้อมูลออเดอร์</span>
    <div class="h-6 w-32 rounded-lg bg-gray-200 dark:bg-white/5" />
    <div class="h-31 rounded-2xl bg-gray-200 dark:bg-white/5" />
    <div class="grid gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
      <div v-for="n in 4" :key="n" class="h-31 rounded-2xl bg-gray-200 dark:bg-white/5" />
    </div>
    <div class="h-96 rounded-2xl bg-gray-200 dark:bg-white/5" />
  </div>
</template>
