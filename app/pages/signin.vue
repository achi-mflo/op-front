<script setup lang="ts">
definePageMeta({ title: 'Signin' })

import SignIn from '@/components/full-width-pages/auth/sign-in'
import AuthLayout from '@/components/layout/AuthLayout.vue'
</script>

<template>
  <AuthLayout>
    <SignIn />
  </AuthLayout>
</template>
