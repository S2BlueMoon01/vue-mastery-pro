<script setup>
import SearchBar from './SearchBar.vue'
import ThemeToggle from '@/components/ui/ThemeToggle.vue'

defineProps({
  lessonIndex: { type: Number, default: 0 },
  lessonTotal: { type: Number, default: 0 }
})
defineEmits(['toggle-sidebar'])
</script>

<template>
  <header
    class="flex-shrink-0 h-14 border-b flex items-center gap-3 px-4 backdrop-blur"
    style="border-color: var(--border); background: color-mix(in srgb, var(--bg-soft) 80%, transparent)"
  >
    <button
      @click="$emit('toggle-sidebar')"
      class="p-2 rounded hover:bg-brand-500/10 transition"
      style="color: var(--text-soft)"
      aria-label="Toggle sidebar"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M3 12h18M3 6h18M3 18h18" />
      </svg>
    </button>

    <SearchBar />

    <div class="ml-auto flex items-center gap-4">
      <span class="hidden sm:inline text-xs" style="color: var(--text-muted)">
        Bài {{ lessonIndex + 1 }}/{{ lessonTotal }}
      </span>
      <ThemeToggle />
    </div>
  </header>
</template>
