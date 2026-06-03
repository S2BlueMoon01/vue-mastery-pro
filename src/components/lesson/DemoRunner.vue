<script setup>
import { ref, onMounted, onBeforeUnmount, createApp } from 'vue'

/**
 * Cho phép EDIT & RUN code Vue trực tiếp.
 * Nhận { template, setup } rồi mount một mini Vue app riêng vào khung kết quả.
 * Yêu cầu: dùng full build của Vue (đã alias trong vite.config.js).
 */
const props = defineProps({
  template: { type: String, required: true },
  setup: { type: Function, default: () => () => ({}) },
  title: { type: String, default: 'Demo tương tác' }
})

const code = ref(props.template.trim())
const error = ref('')
const mountEl = ref(null)
let subApp = null

function run() {
  if (subApp) {
    try { subApp.unmount() } catch {}
    subApp = null
  }
  if (mountEl.value) mountEl.value.innerHTML = ''
  try {
    subApp = createApp({ setup: props.setup, template: code.value })
    subApp.config.errorHandler = (err) => (error.value = String(err))
    subApp.mount(mountEl.value)
    error.value = ''
  } catch (e) {
    error.value = e.message
  }
}

function reset() {
  code.value = props.template.trim()
  run()
}

onMounted(run)
onBeforeUnmount(() => {
  if (subApp) try { subApp.unmount() } catch {}
})
</script>

<template>
  <div class="rounded-xl border my-6 shadow-lg overflow-hidden" style="border-color: var(--border); background: var(--bg-soft)">
    <div class="flex items-center justify-between px-4 py-2.5 border-b" style="border-color: var(--border); background: var(--bg-elev)">
      <span class="text-xs font-semibold text-brand-500 flex items-center gap-2">
        <span class="w-2 h-2 rounded-full bg-brand-400 animate-pulse"></span>{{ title }}
      </span>
      <div class="flex gap-2">
        <button @click="run" class="text-xs px-3 py-1 rounded-md bg-brand-500 hover:bg-brand-600 text-white font-medium transition">▶ Run</button>
        <button @click="reset" class="text-xs px-3 py-1 rounded-md bg-slate-500/20 hover:bg-slate-500/30 transition" style="color: var(--text)">↺ Reset</button>
      </div>
    </div>

    <div class="grid md:grid-cols-2">
      <div class="border-r" style="border-color: var(--border)">
        <div class="text-[10px] uppercase tracking-wide px-3 pt-2" style="color: var(--text-muted)">Template (sửa được)</div>
        <textarea
          v-model="code"
          spellcheck="false"
          class="w-full min-h-[190px] bg-[#0b1120] text-emerald-200 font-mono text-[13px] p-3 outline-none resize-y leading-relaxed"
        ></textarea>
      </div>
      <div>
        <div class="text-[10px] uppercase tracking-wide px-3 pt-2" style="color: var(--text-muted)">Kết quả live</div>
        <div ref="mountEl" class="p-4 min-h-[190px]" style="color: var(--text)"></div>
        <div v-if="error" class="text-red-400 text-xs font-mono px-3 pb-3">⚠ {{ error }}</div>
      </div>
    </div>
  </div>
</template>
