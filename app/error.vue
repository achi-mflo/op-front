<script setup lang="ts">
import type { NuxtError } from '#app'
import Error404 from '@/components/full-width-pages/pages/error-404'

const props = defineProps<{
  error: NuxtError
}>()

const isNotFound = computed(() => props.error.statusCode === 404)
</script>

<template>
  <Error404
    :title="isNotFound ? 'ERROR' : String(error.statusCode)"
    :description="
      isNotFound
        ? 'We can’t seem to find the page you are looking for!'
        : error.message || 'Something went wrong.'
    "
  />
</template>
