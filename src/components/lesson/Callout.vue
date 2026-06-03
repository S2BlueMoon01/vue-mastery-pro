<script setup>
import { computed } from 'vue'

const props = defineProps({
  // tip | warn | pitfall | react | pro
  kind: { type: String, default: 'tip' }
})

const MAP = {
  tip:     { i: '💡', c: 'border-brand-500/40 bg-brand-500/10',   t: 'text-brand-500',  label: 'Mẹo' },
  warn:    { i: '⚠️', c: 'border-amber-500/40 bg-amber-500/10',   t: 'text-amber-500',  label: 'Lưu ý' },
  pitfall: { i: '🕳️', c: 'border-red-500/40 bg-red-500/10',       t: 'text-red-500',    label: 'Common Pitfall' },
  react:   { i: '⚛️', c: 'border-sky-500/40 bg-sky-500/10',       t: 'text-sky-500',    label: 'So sánh với React' },
  pro:     { i: '🚀', c: 'border-violet-500/40 bg-violet-500/10', t: 'text-violet-500', label: 'Pro Tip' }
}
const cfg = computed(() => MAP[props.kind] || MAP.tip)
</script>

<template>
  <div :class="['rounded-lg border-l-4 px-4 py-3 my-4', cfg.c]">
    <div :class="['text-xs font-bold mb-1 flex items-center gap-2', cfg.t]">
      <span>{{ cfg.i }}</span>{{ cfg.label }}
    </div>
    <div class="text-sm leading-relaxed" style="color: var(--text)"><slot /></div>
  </div>
</template>
