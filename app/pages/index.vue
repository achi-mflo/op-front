<template>
  <AdminLayout>
    <div class="space-y-4 md:space-y-6">
      <CurrentOrgCard />
      <OrderOverview />
    </div>
  </AdminLayout>
</template>

<script setup lang="ts">
definePageMeta({ title: 'ภาพรวม' })

import AdminLayout from '@/components/layout/AdminLayout.vue'
import CurrentOrgCard from '@/components/main/dashboard/current-org/index.ts'
import OrderOverview from '@/components/main/dashboard/order-overview/index.ts'
</script>
