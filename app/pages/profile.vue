<script setup lang="ts">
definePageMeta({ title: 'โปรไฟล์' })

import AdminLayout from '@/components/layout/AdminLayout.vue'
import ProfileOverview from '@/components/main/profile/ProfileOverview.vue'
</script>

<template>
  <AdminLayout>
    <ProfileOverview />
  </AdminLayout>
</template>
