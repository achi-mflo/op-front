<template>
  <ConfigProvider :dir="dir">
    <ThemeProvider>
      <SidebarProvider>
        <NuxtPage />
      </SidebarProvider>
    </ThemeProvider>
  </ConfigProvider>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { ConfigProvider } from 'reka-ui'
import ThemeProvider from '@/components/layout/ThemeProvider.vue'
import SidebarProvider from '@/components/layout/SidebarProvider.vue'
import { useRTL } from '@/composables/useRTL'

const route = useRoute()
const { isRtl } = useRTL()
const dir = computed(() => (isRtl.value ? 'rtl' : 'ltr'))

useHead({
  title: computed(() => {
    const title = route.meta.title as string | undefined
    return title
      ? `${title} | TailAdmin - Vue.js Tailwind CSS Dashboard Template`
      : 'TailAdmin - Tailwind CSS Admin Dashboard Template'
  }),
})
</script>
