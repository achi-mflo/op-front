<script setup lang="ts">
definePageMeta({ title: 'ลูกค้า' })

import AdminLayout from '@/components/layout/AdminLayout.vue'
import CustomerList from '@/components/main/customers/CustomerList.vue'
</script>

<template>
  <AdminLayout>
    <CustomerList />
  </AdminLayout>
</template>
