<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { SearchIcon, UsersIcon } from '@lucide/vue'
import { DateRangePicker } from '@/components/ui/date-range-picker'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { CustomerFilters, CustomerInsights, CustomerSort } from '@/services'
import { customerGroups } from '@/utils/customer-group'
import { formatNumber } from '@/utils/format'
import { firstDate, periods, sorts } from './useCustomerFilters'

const props = defineProps<{ filters: CustomerFilters; result: CustomerInsights }>()
const emit = defineEmits<{ change: [filters: Partial<CustomerFilters>, replace?: boolean] }>()

/** Select items cannot have an empty value. */
const ANY = 'any'
const orUndefined = (value: unknown) => (value === ANY ? undefined : String(value))

const customRange = computed(() => {
  const { from, to } = props.filters
  return from && to ? { from, to } : undefined
})
const preset = computed(
  () => periods.find(({ key }) => key === String(props.filters.period)) ?? periods[0]!,
)

const search = ref(props.filters.search ?? '')
let timer: ReturnType<typeof setTimeout> | undefined

watch(search, (value) => {
  clearTimeout(timer)
  timer = setTimeout(() => {
    const next = value.trim() || undefined
    if (next !== props.filters.search) emit('change', { search: next }, true)
  }, 400)
})
// Follow the URL, but leave the text alone while it only differs in spaces being typed.
watch(
  () => props.filters.search,
  (value) => {
    if ((value ?? '') !== search.value.trim()) search.value = value ?? ''
  },
)
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <div class="space-y-4">
    <div role="group" aria-label="กลุ่มลูกค้า" class="flex flex-wrap gap-2">
      <button
        v-for="group in result.groups"
        :key="group.key"
        type="button"
        :aria-pressed="group.key === filters.group"
        class="flex h-9 cursor-pointer items-center gap-2 rounded-lg px-3 text-sm font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-brand-500/20"
        :class="
          group.key === filters.group
            ? 'bg-brand-50 text-brand-500 dark:bg-brand-500/15 dark:text-brand-400'
            : 'text-gray-500 hover:bg-gray-100 hover:text-gray-800 dark:text-gray-400 dark:hover:bg-white/5 dark:hover:text-white'
        "
        @click="$emit('change', { group: group.key })"
      >
        <component :is="group.key === 'all' ? UsersIcon : customerGroups[group.key].icon" class="size-4.5" />
        {{ group.label }}
        <span class="text-xs font-normal">{{ formatNumber(group.customers) }}</span>
      </button>
    </div>

    <div class="grid grid-cols-2 gap-3 xl:grid-cols-[2fr_1fr_1fr_1fr_1fr]">
      <InputGroup class="col-span-2 xl:col-span-1">
        <InputGroupAddon><SearchIcon /></InputGroupAddon>
        <InputGroupInput
          v-model="search"
          type="search"
          maxlength="100"
          aria-label="ค้นหาชื่อหรือเบอร์โทร"
          placeholder="ค้นหาชื่อหรือเบอร์โทร"
        />
      </InputGroup>

      <Select
        :model-value="filters.sort"
        @update:model-value="$emit('change', { sort: $event as CustomerSort })"
      >
        <SelectTrigger aria-label="เรียงตาม"><SelectValue /></SelectTrigger>
        <SelectContent>
          <SelectItem v-for="sort in sorts" :key="sort.value" :value="sort.value">
            {{ sort.label }}
          </SelectItem>
        </SelectContent>
      </Select>

      <DateRangePicker
        :range="customRange ?? preset"
        :presets="periods"
        :preset="customRange ? undefined : preset.key"
        :min="firstDate"
        @preset="$emit('change', { period: Number($event), from: undefined, to: undefined })"
        @range="$emit('change', $event)"
      />

      <Select
        :model-value="filters.channel ?? ANY"
        @update:model-value="$emit('change', { channel: orUndefined($event) })"
      >
        <SelectTrigger aria-label="ช่องทาง"><SelectValue /></SelectTrigger>
        <SelectContent>
          <SelectItem :value="ANY">ทุกช่องทาง</SelectItem>
          <SelectItem v-for="channel in result.channels" :key="channel.id" :value="channel.id">
            {{ channel.name }}
          </SelectItem>
        </SelectContent>
      </Select>

      <Select
        :model-value="filters.province ?? ANY"
        @update:model-value="$emit('change', { province: orUndefined($event) })"
      >
        <SelectTrigger aria-label="จังหวัด"><SelectValue /></SelectTrigger>
        <SelectContent class="max-h-80">
          <SelectItem :value="ANY">ทุกจังหวัด</SelectItem>
          <SelectItem v-for="province in result.provinces" :key="province" :value="province">
            {{ province }}
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  </div>
</template>
