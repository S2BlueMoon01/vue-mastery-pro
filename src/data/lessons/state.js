import { ref, computed } from 'vue'
import { h2, h3, p, ul, code, callout, table, demo } from '../blocks'

export default {
  section: '6. State Management (Pinia)',
  lessons: [
    {
      id: 'pinia-core',
      title: 'Pinia toàn tập',
      blocks: [
        h2('Pinia — quản lý state chính thức của Vue'),
        p('Pinia thay thế Vuex, là thư viện state management <strong>chính thức</strong>. Nhẹ, type-safe, hỗ trợ Composition API và Devtools tuyệt vời. Store <code>course.js</code> của khoá này chính là một Pinia store.'),
        h3('Định nghĩa store (Setup style — khuyến nghị)'),
        code('javascript', `
// stores/counter.js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCounterStore = defineStore('counter', () => {
  const count = ref(0)                          // = state
  const double = computed(() => count.value*2)  // = getter
  function increment() { count.value++ }         // = action
  return { count, double, increment }
})`),
        h3('Định nghĩa store (Option style)'),
        code('javascript', `
export const useCounterStore = defineStore('counter', {
  state: () => ({ count: 0, name: 'Eduardo' }),
  getters: {
    double: (state) => state.count * 2,
    doublePlusOne() { return this.double + 1 }
  },
  actions: {
    increment() { this.count++ },
    async fetchUser() { this.name = (await api.getUser()).name }
  }
})`),
        h3('Dùng trong component'),
        code('vue', `
<script setup>
import { storeToRefs } from 'pinia'
import { useCounterStore } from '@/stores/counter'

const store = useCounterStore()
// ✅ storeToRefs cho state/getters, actions lấy thẳng:
const { count, double } = storeToRefs(store)
const { increment } = store
<\/script>
<template><button @click="increment">{{ count }} / {{ double }}</button></template>`),
        h3('Các API hữu ích'),
        code('javascript', `
store.$patch({ count: 10 })                  // cập nhật nhiều field 1 lần
store.$patch((state) => { state.count++ })   // dạng hàm
store.$reset()                               // về state ban đầu (option style)
store.$subscribe((mutation, state) => {})    // lắng nghe mọi thay đổi
store.$onAction(({ name, after }) => {})     // hook vào action`),
        h3('Persist state (lưu localStorage)'),
        code('javascript', `
// npm i pinia-plugin-persistedstate
import persist from 'pinia-plugin-persistedstate'
pinia.use(persist)
// trong store option:  persist: true`),
        callout('react', 'Pinia ≈ Redux Toolkit / Zustand nhưng <strong>cho phép mutate trực tiếp</strong> (nhờ reactivity), không cần reducer/immutable → ít code hơn nhiều. getters ≈ selectors, actions ≈ thunks.'),
        h3('🎮 Demo: Store dùng chung giữa 2 "component"'),
        demo({
          title: 'Pinia-style store',
          template: `
            <div class="space-y-3">
              <div class="flex gap-4">
                <div class="flex-1 bg-slate-500/10 rounded p-3 text-center">
                  <p class="text-xs opacity-60">Component A</p>
                  <p class="text-2xl font-bold text-brand-500">{{ count }}</p>
                  <button @click="increment" class="mt-1 px-2 py-0.5 text-xs rounded bg-brand-500 text-white">+1</button>
                </div>
                <div class="flex-1 bg-slate-500/10 rounded p-3 text-center">
                  <p class="text-xs opacity-60">Component B (cùng store)</p>
                  <p class="text-2xl font-bold text-sky-500">{{ count }}</p>
                  <p class="text-xs opacity-50 mt-1">x2 = {{ double }}</p>
                </div>
              </div>
              <p class="text-xs text-center opacity-50">Hai "component" chia sẻ cùng state — đặc trưng của store.</p>
            </div>`,
          setup: () => {
            const count = ref(0)
            const double = computed(() => count.value * 2)
            const increment = () => count.value++
            return { count, double, increment }
          }
        }),
        h3('🕳️ Pitfalls'),
        ul(
          'Destructure store không qua <code>storeToRefs</code> → mất reactivity.',
          'Đặt logic async trong getter (getter phải đồng bộ & pure) → dùng action.',
          'Quên gọi store như hàm: <code>useStore()</code>, không phải <code>useStore</code>.'
        )
      ]
    }
  ]
}
