<script setup lang="ts">
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { getInitials } from '@/utils/get-initials'

defineProps<{ name: string; src?: string | null }>()
</script>

<template>
  <Avatar>
    <!-- Pictures come from LINE, whose links expire. The fallback then takes over. -->
    <AvatarImage v-if="src" :src="src" :alt="`รูปของ ${name}`" referrerpolicy="no-referrer" />
    <AvatarFallback
      class="bg-brand-50 text-[length:inherit] font-semibold text-brand-500 dark:bg-brand-500/15 dark:text-brand-400"
    >
      {{ getInitials(name) }}
    </AvatarFallback>
  </Avatar>
</template>
