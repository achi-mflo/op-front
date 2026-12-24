<script setup lang="ts">
definePageMeta({ title: 'สรุปผู้บริหาร' })

import AdminLayout from '@/components/layout/AdminLayout.vue'
import ExecutiveSummary from '@/components/main/executive/ExecutiveSummary.vue'
</script>

<template>
  <AdminLayout>
    <ExecutiveSummary />
  </AdminLayout>
</template>
