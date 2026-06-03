<script setup>
import { computed } from 'vue'
import { flatLessons } from '@/data/curriculum'
import LessonContent from '@/components/lesson/LessonContent.vue'
import LessonNav from '@/components/lesson/LessonNav.vue'

// props.id đến từ route (props: true)
const props = defineProps({ id: { type: String, required: true } })

const lesson = computed(
  () => flatLessons.find((l) => l.id === props.id) || flatLessons[0]
)
</script>

<template>
  <article class="max-w-3xl mx-auto px-6 py-10">
    <p class="text-xs uppercase tracking-wider text-brand-500 font-semibold mb-2">
      {{ lesson.section }}
    </p>

    <!-- key=id để remount & chạy lại animation khi đổi bài -->
    <div :key="lesson.id" class="animate-fade-in">
      <LessonContent :blocks="lesson.blocks" />
      <LessonNav :current-id="lesson.id" />
    </div>

    <footer class="mt-10 text-center text-xs" style="color: var(--text-muted)">
      Vue Mastery VN — Khoá học Vue.js 3 tiếng Việt · Vite + Vue 3 + Pinia + Router + Tailwind + Prism
    </footer>
  </article>
</template>
