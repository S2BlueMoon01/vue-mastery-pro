import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import { flatLessons } from '@/data/curriculum'

const STORAGE_KEY = 'vm_pro_completed'

/**
 * Store quản lý tiến độ học của người dùng.
 * Minh hoạ Pinia "setup style": state = ref, getter = computed, action = function.
 */
export const useCourseStore = defineStore('course', () => {
  // ---- State ----
  const completed = ref(load())

  function load() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    } catch {
      return []
    }
  }

  // ---- Getters ----
  const total = computed(() => flatLessons.length)
  const completedCount = computed(() => completed.value.length)
  const progress = computed(() =>
    total.value ? Math.round((completedCount.value / total.value) * 100) : 0
  )
  const allDone = computed(() => completedCount.value >= total.value)
  const isCompleted = computed(() => (id) => completed.value.includes(id))

  // ---- Actions ----
  function complete(id) {
    if (!completed.value.includes(id)) completed.value.push(id)
  }
  function toggle(id) {
    const i = completed.value.indexOf(id)
    if (i > -1) completed.value.splice(i, 1)
    else completed.value.push(id)
  }
  function reset() {
    completed.value = []
  }

  // Tự đồng bộ localStorage mỗi khi danh sách thay đổi (deep watch trên array)
  watch(
    completed,
    (v) => localStorage.setItem(STORAGE_KEY, JSON.stringify(v)),
    { deep: true }
  )

  return { completed, total, completedCount, progress, allDone, isCompleted, complete, toggle, reset }
})
