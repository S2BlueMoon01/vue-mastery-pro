<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { flatLessons } from '@/data/curriculum'
import { useCourseStore } from '@/stores/course'

const props = defineProps({
  currentId: { type: String, required: true }
})

const router = useRouter()
const store = useCourseStore()

const index = computed(() => flatLessons.findIndex((l) => l.id === props.currentId))
const prevLesson = computed(() => flatLessons[index.value - 1] || null)
const nextLesson = computed(() => flatLessons[index.value + 1] || null)

function go(id) {
  router.push(`/lesson/${id}`)
}
function markComplete() {
  store.complete(props.currentId)
  if (nextLesson.value) go(nextLesson.value.id)
}
</script>

<template>
  <div class="flex items-center justify-between gap-3 mt-12 pt-6 border-t" style="border-color: var(--border)">
    <button
      @click="prevLesson && go(prevLesson.id)"
      :disabled="!prevLesson"
      class="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-500/15 hover:bg-slate-500/25 disabled:opacity-30 disabled:cursor-not-allowed transition text-sm font-medium"
      style="color: var(--text)"
    >
      ← Previous
    </button>

    <button
      @click="markComplete"
      class="px-4 py-2.5 rounded-lg bg-brand-500/15 text-brand-500 hover:bg-brand-500/25 transition text-sm font-medium border border-brand-500/30"
    >
      ✓ Đánh dấu hoàn thành
    </button>

    <button
      @click="nextLesson && go(nextLesson.id)"
      :disabled="!nextLesson"
      class="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-brand-500 text-white hover:bg-brand-600 disabled:opacity-30 disabled:cursor-not-allowed transition text-sm font-semibold"
    >
      Next →
    </button>
  </div>
</template>
