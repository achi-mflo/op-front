<script setup lang="ts">
import { Badge } from '@/components/ui/badge'
import type { CustomerGroup } from '@/services'
import { customerGroups } from '@/utils/customer-group'

defineProps<{ groups: CustomerGroup[] }>()
</script>

<template>
  <span v-if="groups.length" class="flex flex-wrap gap-1">
    <Badge v-for="group in groups" :key="group" size="sm" :color="customerGroups[group].color">
      <component :is="customerGroups[group].icon" :stroke-width="2" />
      {{ customerGroups[group].label }}
    </Badge>
  </span>
</template>
