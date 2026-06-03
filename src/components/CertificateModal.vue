<script setup>
import { ref } from 'vue'
import { useCourseStore } from '@/stores/course'

defineProps({ open: { type: Boolean, default: false } })
const emit = defineEmits(['close'])

const store = useCourseStore()
const name = ref('')
const today = new Date().toLocaleDateString('vi-VN')

function print() {
  window.print()
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="fixed inset-0 z-50 grid place-items-center bg-black/70 backdrop-blur-sm p-4"
      @click.self="emit('close')"
    >
      <div class="rounded-2xl border max-w-lg w-full p-6 animate-fade-in" style="background: var(--bg-soft); border-color: var(--border)">
        <!-- Chưa hoàn thành -->
        <div v-if="!store.allDone" class="text-center py-6">
          <p class="text-5xl mb-3">🔒</p>
          <h3 class="text-xl font-bold mb-2" style="color: var(--heading)">Chưa thể nhận chứng chỉ</h3>
          <p class="text-sm mb-4" style="color: var(--text-soft)">
            Bạn cần hoàn thành tất cả {{ store.total }} bài học. Hiện tại:
            <b class="text-brand-500">{{ store.completedCount }}/{{ store.total }}</b> ({{ store.progress }}%).
          </p>
          <button @click="emit('close')" class="px-4 py-2 rounded-lg bg-slate-500/15 text-sm" style="color: var(--text)">
            Tiếp tục học
          </button>
        </div>

        <!-- Đã hoàn thành -->
        <div v-else>
          <div class="certificate-print rounded-xl border-4 border-double border-brand-500/50 bg-gradient-to-br from-slate-800 to-slate-900 p-8 text-center relative overflow-hidden">
            <div class="absolute top-2 right-2 text-3xl opacity-20">🟢</div>
            <p class="text-xs uppercase tracking-[0.3em] text-brand-400 mb-2">Certificate of Completion</p>
            <p class="text-sm text-slate-400 mb-4">Chứng nhận hoàn thành khoá học</p>
            <h2 class="text-2xl font-extrabold text-white mb-1">Vue.js 3 từ Cơ Bản đến Pro</h2>
            <div class="w-16 h-0.5 bg-brand-500 mx-auto my-4"></div>
            <p class="text-sm text-slate-400 mb-1">Được trao cho</p>
            <input
              v-model="name"
              placeholder="Nhập tên của bạn"
              class="text-center text-xl font-bold text-brand-300 bg-transparent border-b border-slate-600 focus:border-brand-500 outline-none px-2 py-1 mb-4"
            />
            <p class="text-xs text-slate-500">
              Đã hoàn thành {{ store.total }} bài học · Composition API · Pinia · Router · i18n · Forms · Testing
            </p>
            <p class="text-xs text-slate-500 mt-3">Vue Mastery VN · {{ today }}</p>
          </div>

          <div class="flex gap-2 mt-4">
            <button @click="emit('close')" class="flex-1 px-4 py-2 rounded-lg bg-slate-500/15 text-sm" style="color: var(--text)">Đóng</button>
            <button @click="print" class="flex-1 px-4 py-2 rounded-lg bg-brand-500 text-white text-sm font-semibold">🖨️ In / Lưu PDF</button>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>
