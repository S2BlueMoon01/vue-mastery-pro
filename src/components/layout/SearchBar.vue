<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { useSearch } from '@/composables/useSearch'

const router = useRouter()
const { query, results, clear } = useSearch()
const open = ref(false)
const inputRef = ref(null)

function go(id) {
  router.push(`/lesson/${id}`)
  open.value = false
  clear()
}

function onKey(e) {
  const tag = document.activeElement?.tagName
  if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA') {
    e.preventDefault()
    open.value = true
    inputRef.value?.focus()
  }
  if (e.key === 'Escape') open.value = false
}

onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <div class="relative flex-1 max-w-md">
    <input
      ref="inputRef"
      v-model="query"
      @focus="open = true"
      placeholder="Tìm kiếm bài học... (phím /)"
      class="w-full pl-9 pr-3 py-2 rounded-lg border text-sm focus:border-brand-500 focus:outline-none transition"
      style="background: var(--bg-elev); border-color: var(--border); color: var(--text)"
    />
    <svg class="absolute left-2.5 top-2.5" style="color: var(--text-muted)" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
    </svg>

    <!-- Dropdown kết quả -->
    <div
      v-if="open && query"
      class="absolute top-full mt-1 w-full border rounded-lg shadow-2xl overflow-hidden z-30 animate-fade-in"
      style="background: var(--bg-elev); border-color: var(--border)"
    >
      <button
        v-for="r in results"
        :key="r.id"
        @click="go(r.id)"
        class="w-full text-left px-4 py-2.5 hover:bg-brand-500/10 transition border-b last:border-0"
        style="border-color: var(--border)"
      >
        <p class="text-sm font-medium" style="color: var(--text)">{{ r.title }}</p>
        <p class="text-[11px]" style="color: var(--text-muted)">{{ r.section }}</p>
      </button>
      <p v-if="results.length === 0" class="px-4 py-3 text-sm" style="color: var(--text-muted)">
        Không tìm thấy "{{ query }}"
      </p>
    </div>

    <!-- Overlay đóng dropdown khi click ra ngoài -->
    <div v-if="open && query" @click="open = false" class="fixed inset-0 z-20"></div>
  </div>
</template>
