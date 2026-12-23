<script setup lang="ts">
definePageMeta({ title: 'Signup' })

import SignUp from '@/components/full-width-pages/auth/sign-up'
import AuthLayout from '@/components/layout/AuthLayout.vue'
</script>

<template>
  <AuthLayout>
    <SignUp />
  </AuthLayout>
</template>
