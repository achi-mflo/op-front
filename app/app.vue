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
import { setLucideProps } from '@lucide/vue'
import { ConfigProvider } from 'reka-ui'
import ThemeProvider from '@/components/layout/ThemeProvider.vue'
import SidebarProvider from '@/components/layout/SidebarProvider.vue'
import { useRTL } from '@/composables/useRTL'

setLucideProps({ strokeWidth: 1.5 })

const route = useRoute()
const { isRtl } = useRTL()
const dir = computed(() => (isRtl.value ? 'rtl' : 'ltr'))

useHead({
  title: computed(() => {
    const title = route.meta.title as string | undefined
    return title
      ? `${title} | OrderPang`
      : 'OrderPang'
  }),
})
</script>
