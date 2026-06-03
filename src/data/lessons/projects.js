import { ref, reactive, computed } from 'vue'
import { h2, h3, p, ul, code, demo } from '../blocks'

export default {
  section: '12. Mini Projects',
  lessons: [
    {
      id: 'proj-todo',
      title: 'Project: Todo App',
      blocks: [
        h2('Mini Project 1 — Todo App'),
        p('Tổng hợp: <code>v-model</code>, <code>v-for</code>, <code>computed</code>, filter, localStorage. Bên dưới chạy thật, sửa được.'),
        h3('Cấu trúc với Pinia'),
        code('javascript', `
// stores/todos.js
export const useTodoStore = defineStore('todos', () => {
  const todos = ref(JSON.parse(localStorage.getItem('todos') || '[]'))
  const filter = ref('all')

  const filtered = computed(() => {
    if (filter.value === 'active') return todos.value.filter(t => !t.done)
    if (filter.value === 'done')   return todos.value.filter(t => t.done)
    return todos.value
  })
  const remaining = computed(() => todos.value.filter(t => !t.done).length)

  function add(text) { if (text.trim()) todos.value.push({ id: Date.now(), text, done: false }) }
  function remove(id) { todos.value = todos.value.filter(t => t.id !== id) }

  watch(todos, (v) => localStorage.setItem('todos', JSON.stringify(v)), { deep: true })
  return { todos, filter, filtered, remaining, add, remove }
})`),
        h3('🎮 Todo App chạy thật'),
        demo({
          title: 'Todo App',
          template: `
            <div class="space-y-3">
              <form @submit.prevent="add" class="flex gap-2">
                <input v-model.trim="text" placeholder="Thêm việc cần làm..."
                  class="flex-1 px-3 py-1.5 rounded bg-slate-500/10 border border-slate-500/30 text-sm">
                <button class="px-4 rounded bg-brand-500 text-white text-sm">Thêm</button>
              </form>
              <div class="flex gap-2 text-xs">
                <button v-for="f in ['all','active','done']" :key="f" @click="filter=f"
                  :class="['px-2 py-0.5 rounded', filter===f?'bg-brand-500 text-white':'bg-slate-500/15']">{{ f }}</button>
                <span class="ml-auto opacity-50">Còn lại: {{ remaining }}</span>
              </div>
              <ul class="space-y-1">
                <li v-for="t in filtered" :key="t.id" class="flex items-center gap-2 bg-slate-500/10 rounded px-3 py-2 text-sm">
                  <input type="checkbox" :checked="t.done" @change="t.done=!t.done">
                  <span :class="['flex-1', t.done && 'line-through opacity-50']">{{ t.text }}</span>
                  <button @click="remove(t.id)" class="text-red-500 text-xs">✕</button>
                </li>
                <li v-if="filtered.length===0" class="text-center opacity-50 text-sm py-2">Chưa có việc nào.</li>
              </ul>
            </div>`,
          setup: () => {
            const todos = reactive([
              { id: 1, text: 'Học Composition API', done: true },
              { id: 2, text: 'Làm Todo App', done: false }
            ])
            const text = ref('')
            const filter = ref('all')
            const filtered = computed(() => {
              if (filter.value === 'active') return todos.filter((t) => !t.done)
              if (filter.value === 'done') return todos.filter((t) => t.done)
              return todos
            })
            const remaining = computed(() => todos.filter((t) => !t.done).length)
            const add = () => { if (text.value) { todos.push({ id: Date.now(), text: text.value, done: false }); text.value = '' } }
            const remove = (id) => { const i = todos.findIndex((t) => t.id === id); if (i > -1) todos.splice(i, 1) }
            return { todos, text, filter, filtered, remaining, add, remove }
          }
        }),
        h3('📝 Nâng cấp'),
        ul('Edit khi double click.', 'Nút "Clear completed".', 'Đồng bộ localStorage bằng watch.', 'Transition khi thêm/xoá.')
      ]
    },
    {
      id: 'proj-ecom',
      title: 'Project: E-commerce mini',
      blocks: [
        h2('Mini Project 2 — E-commerce mini'),
        p('Tổng hợp: danh sách sản phẩm, giỏ hàng (Pinia), tính tổng, định dạng tiền tệ.'),
        code('javascript', `
// stores/cart.js
export const useCartStore = defineStore('cart', () => {
  const items = ref([])   // { product, qty }
  const total = computed(() => items.value.reduce((s,i) => s + i.product.price*i.qty, 0))
  const count = computed(() => items.value.reduce((s,i) => s + i.qty, 0))
  function addToCart(p) {
    const f = items.value.find(i => i.product.id === p.id)
    if (f) f.qty++; else items.value.push({ product: p, qty: 1 })
  }
  function removeFromCart(id) { items.value = items.value.filter(i => i.product.id !== id) }
  return { items, total, count, addToCart, removeFromCart }
})`),
        h3('🎮 Shop mini chạy thật'),
        demo({
          title: 'E-commerce',
          template: `
            <div class="grid sm:grid-cols-2 gap-4">
              <div>
                <p class="text-xs uppercase opacity-50 mb-2">Sản phẩm</p>
                <div class="space-y-2">
                  <div v-for="p in products" :key="p.id" class="flex items-center gap-2 bg-slate-500/10 rounded p-2 text-sm">
                    <span class="text-xl">{{ p.emoji }}</span>
                    <div class="flex-1">
                      <p class="font-medium">{{ p.name }}</p>
                      <p class="text-xs text-brand-500">{{ p.price.toLocaleString() }}đ</p>
                    </div>
                    <button @click="add(p)" class="px-2 py-1 rounded bg-brand-500 text-white text-xs">+ Giỏ</button>
                  </div>
                </div>
              </div>
              <div>
                <p class="text-xs uppercase opacity-50 mb-2">Giỏ hàng ({{ count }})</p>
                <div class="space-y-2">
                  <div v-for="i in cart" :key="i.p.id" class="flex items-center gap-2 bg-slate-500/10 rounded p-2 text-sm">
                    <span>{{ i.p.emoji }}</span>
                    <span class="flex-1">{{ i.p.name }} ×{{ i.qty }}</span>
                    <button @click="rm(i.p.id)" class="text-red-500 text-xs">✕</button>
                  </div>
                  <p v-if="cart.length===0" class="opacity-50 text-sm">Giỏ trống.</p>
                  <div v-else class="border-t pt-2 flex justify-between font-bold text-brand-500" style="border-color: var(--border)">
                    <span>Tổng</span><span>{{ total.toLocaleString() }}đ</span>
                  </div>
                </div>
              </div>
            </div>`,
          setup: () => {
            const products = ref([
              { id: 1, name: 'Áo Vue', price: 250000, emoji: '👕' },
              { id: 2, name: 'Mũ Vite', price: 150000, emoji: '🧢' },
              { id: 3, name: 'Sticker', price: 25000, emoji: '🏷️' }
            ])
            const cart = reactive([])
            const total = computed(() => cart.reduce((s, i) => s + i.p.price * i.qty, 0))
            const count = computed(() => cart.reduce((s, i) => s + i.qty, 0))
            const add = (p) => { const f = cart.find((i) => i.p.id === p.id); if (f) f.qty++; else cart.push({ p, qty: 1 }) }
            const rm = (id) => { const i = cart.findIndex((x) => x.p.id === id); if (i > -1) cart.splice(i, 1) }
            return { products, cart, total, count, add, rm }
          }
        })
      ]
    },
    {
      id: 'proj-dashboard',
      title: 'Project: Dashboard Layout',
      blocks: [
        h2('Mini Project 3 — Dashboard Layout'),
        p('Tổng hợp: layout responsive, stat cards, reactive data, computed tổng hợp.'),
        code('vue', `
<!-- layouts/DashboardLayout.vue -->
<template>
  <div class="dashboard">
    <aside class="sidebar"><slot name="sidebar" /></aside>
    <div class="main">
      <header class="topbar"><slot name="topbar" /></header>
      <main class="content"><slot /></main>
    </div>
  </div>
</template>`),
        h3('🎮 Dashboard chạy thật'),
        demo({
          title: 'Dashboard',
          template: `
            <div class="space-y-4">
              <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <div v-for="s in stats" :key="s.label" class="bg-slate-500/10 rounded-lg p-3">
                  <p class="text-xs opacity-60">{{ s.label }}</p>
                  <p class="text-xl font-bold" :class="s.color">{{ s.value }}</p>
                  <p class="text-[11px]" :class="s.trend>0?'text-brand-500':'text-red-500'">
                    {{ s.trend>0?'▲':'▼' }} {{ Math.abs(s.trend) }}%
                  </p>
                </div>
              </div>
              <div class="bg-slate-500/10 rounded-lg p-3">
                <p class="text-xs opacity-60 mb-2">Doanh thu 7 ngày</p>
                <div class="flex items-end gap-1 h-24">
                  <div v-for="(v,i) in chart" :key="i"
                    class="flex-1 bg-brand-500/70 rounded-t hover:bg-brand-400 transition"
                    :style="{ height: (v/maxVal*100)+'%' }" :title="v"></div>
                </div>
              </div>
            </div>`,
          setup: () => {
            const stats = ref([
              { label: 'Doanh thu', value: '42.5M', trend: 12, color: 'text-brand-500' },
              { label: 'Đơn hàng', value: '1,284', trend: 8, color: 'text-sky-500' },
              { label: 'Người dùng', value: '9,431', trend: -3, color: 'text-violet-500' },
              { label: 'Tỷ lệ', value: '3.2%', trend: 5, color: 'text-amber-500' }
            ])
            const chart = ref([40, 65, 45, 80, 60, 95, 70])
            const maxVal = computed(() => Math.max(...chart.value))
            return { stats, chart, maxVal }
          }
        }),
        h3('🎓 Hoàn thành khoá học!'),
        p('Bạn đã đi hết lộ trình từ cơ bản đến pro. Đánh dấu hoàn thành tất cả bài để mở khoá <strong>Chứng chỉ</strong> ở sidebar. Chúc bạn code Vue vui vẻ! 🟢')
      ]
    }
  ]
}
