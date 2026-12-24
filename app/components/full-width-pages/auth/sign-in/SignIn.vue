<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ChevronLeftIcon } from '@/icons/layout'
import AuthDivider from '../Divider.vue'
import SignInFormFields from './Form.vue'
import SignInHeader from './Header.vue'
import SocialButtons from './SocialButton.vue'
</script>

<template>
  <div class="flex w-full flex-1 flex-col lg:w-1/2">


    <div class="mx-auto flex w-full max-w-md flex-1 flex-col justify-center">
      <div>
        <SignInHeader />

        <div>

          <SignInFormFields />

          <div class="mt-5">

          </div>
        </div>
      </div>
    </div>
  </div>
</template>
