<script setup>
import { useTheme } from '@/composables/useTheme'

const { theme, toggle } = useTheme()
</script>

<template>
  <button
    @click="toggle"
    class="relative w-14 h-7 rounded-full transition-colors border"
    :class="theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-amber-200 border-amber-300'"
    :aria-label="`Chuyển sang ${theme === 'dark' ? 'light' : 'dark'} mode`"
    :title="`Theme: ${theme}`"
  >
    <span
      class="absolute top-0.5 left-0.5 w-6 h-6 rounded-full grid place-items-center text-xs transition-transform duration-300 shadow"
      :class="theme === 'dark' ? 'translate-x-7 bg-slate-900' : 'translate-x-0 bg-white'"
    >
      {{ theme === 'dark' ? '🌙' : '☀️' }}
    </span>
  </button>
</template>
