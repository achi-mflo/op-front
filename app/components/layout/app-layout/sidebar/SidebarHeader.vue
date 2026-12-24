<script setup lang="ts">
import { RouterLink } from 'vue-router'
import AppLogo from '@/components/common/AppLogo.vue'
import { SidebarHeader } from '@/components/ui/sidebar'

interface AppSidebarHeaderProps {
  showContent: boolean
}

defineProps<AppSidebarHeaderProps>()
</script>

<template>
  <SidebarHeader class="px-5 py-8">
    <RouterLink to="/">
      <AppLogo v-if="showContent" />
      <img
        v-else
        src="/images/logo/orderpang-icon.webp"
        alt="OrderPang"
        width="40"
        height="40"
      />
    </RouterLink>
  </SidebarHeader>
</template>
