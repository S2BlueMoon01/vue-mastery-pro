<script setup>
import { useRoute, useRouter } from 'vue-router'
import { CURRICULUM } from '@/data/curriculum'
import { useCourseStore } from '@/stores/course'
import ProgressBar from '@/components/ui/ProgressBar.vue'

defineProps({ open: { type: Boolean, default: true } })
const emit = defineEmits(['open-certificate'])

const route = useRoute()
const router = useRouter()
const store = useCourseStore()

function go(id) {
  router.push(`/lesson/${id}`)
}
</script>

<template>
  <aside
    class="flex-shrink-0 flex flex-col transition-all duration-300 border-r"
    :class="open ? 'w-72' : 'w-0'"
    style="background: var(--bg-soft); border-color: var(--border)"
  >
    <div class="overflow-hidden h-full flex flex-col" v-show="open">
      <!-- Logo -->
      <div class="px-5 py-4 border-b flex items-center gap-2" style="border-color: var(--border)">
        <span class="text-2xl">🟢</span>
        <div>
          <h1 class="font-extrabold leading-tight" style="color: var(--heading)">
            Vue Mastery <span class="text-brand-500">VN</span>
          </h1>
          <p class="text-[11px]" style="color: var(--text-muted)">Cơ bản → Pro</p>
        </div>
      </div>

      <!-- Progress -->
      <div class="px-5 py-3 border-b" style="border-color: var(--border)">
        <ProgressBar :value="store.progress" :done="store.completedCount" :total="store.total" />
      </div>

      <!-- Nav -->
      <nav class="flex-1 overflow-y-auto px-3 py-3 space-y-4">
        <div v-for="sec in CURRICULUM" :key="sec.section">
          <p class="px-2 text-[11px] font-bold uppercase tracking-wider mb-1" style="color: var(--text-muted)">
            {{ sec.section }}
          </p>
          <ul class="space-y-0.5">
            <li v-for="l in sec.lessons" :key="l.id">
              <button
                @click="go(l.id)"
                class="w-full text-left px-3 py-1.5 rounded-md text-sm flex items-center gap-2 transition group"
                :class="route.params.id === l.id ? 'bg-brand-500/15 text-brand-500 font-medium' : 'hover:bg-brand-500/5'"
                :style="route.params.id === l.id ? '' : 'color: var(--text-soft)'"
              >
                <span
                  @click.stop="store.toggle(l.id)"
                  class="w-4 h-4 rounded-full border flex-shrink-0 grid place-items-center text-[9px] transition"
                  :class="store.isCompleted(l.id) ? 'bg-brand-500 border-brand-500 text-white' : 'border-slate-400/50'"
                >
                  <span v-if="store.isCompleted(l.id)">✓</span>
                </span>
                <span class="truncate">{{ l.title }}</span>
              </button>
            </li>
          </ul>
        </div>

        <!-- Certificate -->
        <button
          @click="emit('open-certificate')"
          class="w-full text-left px-3 py-2 rounded-md text-sm flex items-center gap-2 mt-2"
          :class="store.allDone ? 'bg-amber-500/15 text-amber-500 font-medium' : 'hover:bg-brand-500/5'"
          :style="store.allDone ? '' : 'color: var(--text-muted)'"
        >
          <span>🎓</span> Chứng chỉ <span v-if="store.allDone">(Sẵn sàng!)</span>
        </button>
      </nav>
    </div>
  </aside>
</template>
