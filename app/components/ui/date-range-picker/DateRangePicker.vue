<script setup lang="ts">
import { computed, ref, shallowRef, watch } from 'vue'
import { parseDate } from '@internationalized/date'
import type { DateValue } from '@internationalized/date'
import {
  PopoverContent,
  PopoverPortal,
  PopoverRoot,
  PopoverTrigger,
  RangeCalendarCell,
  RangeCalendarCellTrigger,
  RangeCalendarGrid,
  RangeCalendarGridBody,
  RangeCalendarGridHead,
  RangeCalendarGridRow,
  RangeCalendarHeadCell,
  RangeCalendarHeader,
  RangeCalendarHeading,
  RangeCalendarNext,
  RangeCalendarPrev,
  RangeCalendarRoot,
} from 'reka-ui'
import { CalendarDaysIcon, ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { thaiToday } from '@/utils/date-range'
import type { DateRange, DateRangePreset } from '@/utils/date-range'
import { formatDateRange } from '@/utils/format'

const props = defineProps<{
  range: DateRange
  presets: DateRangePreset[]
  /** Key of the chosen preset. Leave out when the dates were picked by hand. */
  preset?: string
  /** First date that can be picked. */
  min?: string
  maxDays?: number
}>()

const emit = defineEmits<{ preset: [key: string]; range: [range: DateRange] }>()

interface Draft {
  start: DateValue | undefined
  end: DateValue | undefined
}

const open = ref(false)
const draft = shallowRef<Draft>({ start: undefined, end: undefined })

watch(open, (isOpen) => {
  if (isOpen) draft.value = { start: parseDate(props.range.from), end: parseDate(props.range.to) }
})

// The calendar's own heading shows the Christian year, whatever its locale says.
const monthHeading = (month: DateValue) =>
  new Intl.DateTimeFormat('th-TH-u-ca-buddhist', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })
    .format(month.toDate('UTC'))
    .replace('พ.ศ. ', '')

const presetLabel = computed(() => props.presets.find(({ key }) => key === props.preset)?.label)
const rangeLabel = computed(() => formatDateRange(props.range.from, props.range.to))

const draftRange = computed<DateRange | undefined>(() => {
  const { start, end } = draft.value
  return start && end ? { from: start.toString(), to: end.toString() } : undefined
})

const choosePreset = (key: string) => {
  emit('preset', key)
  open.value = false
}

const applyDraft = () => {
  if (!draftRange.value) return
  emit('range', draftRange.value)
  open.value = false
}
</script>

<template>
  <PopoverRoot v-model:open="open">
    <PopoverTrigger as-child>
      <Button
        variant="outline"
        class="h-11 w-full justify-between"
        :aria-label="`ช่วงวันที่ ${presetLabel ?? ''} ${rangeLabel}`"
      >
        <CalendarDaysIcon class="text-brand-500 dark:text-brand-400" />
        <span class="min-w-0 flex-1 truncate text-start">
          <template v-if="presetLabel">{{ presetLabel }}</template>
          <template v-else>{{ rangeLabel }}</template>
        </span>
        <ChevronDownIcon class="size-4 text-gray-500 dark:text-gray-400" />
      </Button>
    </PopoverTrigger>
    <PopoverPortal>
      <PopoverContent
        align="end"
        :side-offset="8"
        :collision-padding="12"
        class="z-99999 max-h-(--reka-popover-content-available-height) w-[min(34rem,calc(100vw-1.5rem))] overflow-y-auto rounded-2xl border border-gray-200 bg-white shadow-theme-lg outline-none sm:flex dark:border-gray-800 dark:bg-[#1E2635]"
      >
        <div
          role="group"
          aria-label="ช่วงวันที่ที่ใช้บ่อย"
          class="grid grid-cols-3 content-start gap-1 border-b border-gray-100 p-3 sm:w-40 sm:shrink-0 sm:grid-cols-1 sm:border-e sm:border-b-0 dark:border-gray-800"
        >
          <button
            v-for="item in presets"
            :key="item.key"
            type="button"
            :aria-pressed="item.key === preset"
            class="cursor-pointer rounded-lg px-3 py-2 text-start text-sm transition-colors outline-none focus-visible:ring-3 focus-visible:ring-brand-500/20"
            :class="
              item.key === preset
                ? 'bg-brand-50 font-medium text-brand-500 dark:bg-brand-500/15 dark:text-brand-400'
                : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/5'
            "
            @click="choosePreset(item.key)"
          >
            {{ item.label }}
          </button>
        </div>

        <div class="flex-1 p-4">
          <RangeCalendarRoot
            v-slot="{ weekDays, grid }"
            v-model="draft"
            locale="th-TH-u-ca-buddhist"
            :week-starts-on="1"
            :min-value="min ? parseDate(min) : undefined"
            :max-value="thaiToday()"
            :maximum-days="maxDays"
            fixed-weeks
          >
            <RangeCalendarHeader class="flex items-center justify-between">
              <RangeCalendarPrev as-child>
                <Button variant="ghost" size="icon-sm" aria-label="เดือนก่อนหน้า">
                  <ChevronLeftIcon />
                </Button>
              </RangeCalendarPrev>
              <RangeCalendarHeading
                class="text-sm font-semibold text-gray-800 dark:text-white/90"
              >
                {{ grid[0] ? monthHeading(grid[0].value) : '' }}
              </RangeCalendarHeading>
              <RangeCalendarNext as-child>
                <Button variant="ghost" size="icon-sm" aria-label="เดือนถัดไป">
                  <ChevronRightIcon />
                </Button>
              </RangeCalendarNext>
            </RangeCalendarHeader>

            <RangeCalendarGrid
              v-for="month in grid"
              :key="month.value.toString()"
              class="mt-3 w-full border-collapse select-none"
            >
              <RangeCalendarGridHead>
                <RangeCalendarGridRow class="grid grid-cols-7">
                  <RangeCalendarHeadCell
                    v-for="day in weekDays"
                    :key="day"
                    class="py-1 text-xs font-medium text-gray-500 dark:text-gray-400"
                  >
                    {{ day }}
                  </RangeCalendarHeadCell>
                </RangeCalendarGridRow>
              </RangeCalendarGridHead>
              <RangeCalendarGridBody>
                <RangeCalendarGridRow
                  v-for="(week, index) in month.rows"
                  :key="index"
                  class="mt-1 grid grid-cols-7"
                >
                  <RangeCalendarCell v-for="day in week" :key="day.toString()" :date="day">
                    <RangeCalendarCellTrigger
                      :day="day"
                      :month="month.value"
                      class="flex h-9 w-full cursor-pointer items-center justify-center text-sm text-gray-700 outline-none hover:bg-gray-100 focus-visible:ring-3 focus-visible:ring-brand-500/30 data-disabled:pointer-events-none data-disabled:text-gray-300 data-highlighted:bg-brand-50 data-outside-view:invisible data-selected:bg-brand-50 data-selected:text-brand-500 data-selection-end:rounded-e-lg data-selection-end:bg-brand-500 data-selection-end:text-white data-selection-start:rounded-s-lg data-selection-start:bg-brand-500 data-selection-start:text-white data-today:font-semibold data-today:underline data-today:underline-offset-4 dark:text-gray-300 dark:hover:bg-white/5 dark:data-disabled:text-gray-600 dark:data-highlighted:bg-brand-500/15 dark:data-selected:bg-brand-500/15 dark:data-selected:text-brand-400 dark:data-selection-end:bg-brand-500 dark:data-selection-end:text-white dark:data-selection-start:bg-brand-500 dark:data-selection-start:text-white"
                    />
                  </RangeCalendarCell>
                </RangeCalendarGridRow>
              </RangeCalendarGridBody>
            </RangeCalendarGrid>
          </RangeCalendarRoot>

          <div
            class="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4 dark:border-gray-800"
          >
            <p class="text-xs text-gray-500 dark:text-gray-400" aria-live="polite">
              {{
                draftRange
                  ? formatDateRange(draftRange.from, draftRange.to)
                  : 'เลือกวันเริ่มต้นและวันสิ้นสุด'
              }}
            </p>
            <Button size="sm" :disabled="!draftRange" @click="applyDraft">ใช้ช่วงนี้</Button>
          </div>
        </div>
      </PopoverContent>
    </PopoverPortal>
  </PopoverRoot>
</template>
