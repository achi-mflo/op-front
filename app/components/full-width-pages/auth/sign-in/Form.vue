<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from '@/components/ui/input-group'
import { useAuth } from '@/composables/useAuth'
import { useFormValidation } from '@/composables/useFormValidation'
import { EyeCloseIcon, EyeIcon } from '@/icons/layout'
import { ApiError } from '@/services'
import { validateSignIn, type SignInFormData } from './schema'

const route = useRoute()
const router = useRouter()
const { login } = useAuth()
const showPassword = ref(false)
const serverError = ref('')

const { values, errorOf, touch, handleSubmit, isSubmitting } = useFormValidation<SignInFormData>(
  { username: '', password: '', keepLoggedIn: false },
  validateSignIn,
)

const onSubmit = handleSubmit(async ({ username, password, keepLoggedIn }) => {
  serverError.value = ''
  try {
    await login({ username: username.trim(), password }, keepLoggedIn)
  } catch (error) {
    if (!(error instanceof ApiError)) throw error
    serverError.value =
      error.fieldError('username') ?? error.fieldError('password') ?? error.message
    return
  }
  // Re-runs the auth middleware, which sends signed-in users to the page they asked for.
  await router.replace({ path: '/signin', query: route.query, force: true })
})
</script>

<template>
  <form class="space-y-5" novalidate @submit="onSubmit">
    <Field :data-invalid="Boolean(errorOf('username'))">
      <FieldLabel for="username" class="mb-1.5 block">
        Username <span class="text-red-500">*</span>
      </FieldLabel>
      <Input
        id="username"
        v-model="values.username"
        type="text"
        autocomplete="username"
        placeholder="Enter your username"
        :aria-invalid="errorOf('username') ? 'true' : undefined"
        @blur="touch('username')"
      />
      <FieldError :errors="[{ message: errorOf('username') }]" />
    </Field>

    <Field :data-invalid="Boolean(errorOf('password'))">
      <FieldLabel class="mb-1.5 block"> Password <span class="text-red-500">*</span> </FieldLabel>
      <InputGroup>
        <InputGroupInput
          v-model="values.password"
          :type="showPassword ? 'text' : 'password'"
          autocomplete="current-password"
          placeholder="Enter your password"
          :aria-invalid="errorOf('password') ? 'true' : undefined"
          @blur="touch('password')"
        />
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            size="icon-xs"
            :aria-label="showPassword ? 'Hide password' : 'Show password'"
            class="text-gray-500 dark:text-gray-400"
            @click="showPassword = !showPassword"
          >
            <EyeIcon v-if="showPassword" class="fill-current" />
            <EyeCloseIcon v-else class="fill-current" />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <FieldError :errors="[{ message: errorOf('password') }]" />
    </Field>

    <div class="flex items-center justify-between">
      <Field orientation="horizontal" class="w-auto items-center gap-3">
        <Checkbox
          id="keep-logged-in"
          :model-value="values.keepLoggedIn"
          @update:model-value="values.keepLoggedIn = Boolean($event)"
        />
        <FieldLabel
          for="keep-logged-in"
          class="text-theme-sm block cursor-pointer font-normal text-gray-700 dark:text-gray-400"
        >
          Keep me logged in
        </FieldLabel>
      </Field>
      <RouterLink
        to="/reset-password"
        class="text-sm text-brand-500 hover:text-brand-600 dark:text-brand-400"
      >
        Forgot password?
      </RouterLink>
    </div>

    <FieldError v-if="serverError" :errors="[{ message: serverError }]" />

    <div>
      <Button class="w-full" size="lg" type="submit" :disabled="isSubmitting">
        {{ isSubmitting ? 'Signing In...' : 'Sign In' }}
      </Button>
    </div>
  </form>
</template>
