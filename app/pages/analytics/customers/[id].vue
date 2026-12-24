<script setup lang="ts">
definePageMeta({ title: 'รายละเอียดลูกค้า' })

import { useRoute } from 'vue-router'
import AdminLayout from '@/components/layout/AdminLayout.vue'
import CustomerDetail from '@/components/main/customers/CustomerDetail.vue'

const id = String(useRoute().params.id)
</script>

<template>
  <AdminLayout>
    <CustomerDetail :id="id" />
  </AdminLayout>
</template>
