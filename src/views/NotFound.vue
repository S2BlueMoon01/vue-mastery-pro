<script setup>
import { flatLessons } from '@/data/curriculum'
</script>

<template>
  <div class="h-full grid place-items-center text-center px-6">
    <div>
      <p class="text-7xl mb-4">🤔</p>
      <h1 class="text-2xl font-bold mb-2" style="color: var(--heading)">404 — Không tìm thấy trang</h1>
      <p class="text-sm mb-6" style="color: var(--text-soft)">Trang bạn tìm không tồn tại.</p>
      <RouterLink
        :to="`/lesson/${flatLessons[0].id}`"
        class="inline-block px-5 py-2.5 rounded-lg bg-brand-500 text-white text-sm font-semibold hover:bg-brand-600 transition"
      >
        ← Về trang đầu khoá học
      </RouterLink>
    </div>
  </div>
</template>
