<script setup>
defineProps({
  value: { type: Number, default: 0 }, // 0..100
  done: { type: Number, default: 0 },
  total: { type: Number, default: 0 }
})
</script>

<template>
  <div>
    <div class="flex justify-between text-[11px] mb-1" style="color: var(--text-soft)">
      <span>Tiến độ học</span>
      <span class="text-brand-500 font-semibold">{{ value }}%</span>
    </div>
    <div class="h-2 rounded-full overflow-hidden" style="background: var(--bg-elev)">
      <div
        class="h-full bg-gradient-to-r from-brand-500 to-emerald-400 transition-all duration-500"
        :style="{ width: value + '%' }"
      ></div>
    </div>
    <p class="text-[10px] mt-1" style="color: var(--text-muted)">{{ done }} / {{ total }} bài hoàn thành</p>
  </div>
</template>
