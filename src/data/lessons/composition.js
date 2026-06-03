import { ref } from 'vue'
import { h2, h3, p, ul, code, callout, table, demo } from '../blocks'

export default {
  section: '5. Composition API',
  lessons: [
    {
      id: 'comp-api-core',
      title: 'setup, toRef, toRefs',
      blocks: [
        h2('Composition API chuyên sâu'),
        h3('setup() và <script setup>'),
        p('<code>setup()</code> chạy <strong>một lần duy nhất</strong> trước khi component được tạo. Mọi thứ return ra dùng được trong template. <code>&lt;script setup&gt;</code> là cú pháp đường bỏ luôn phần return.'),
        code('vue', `
<script setup>
import { ref } from 'vue'
const count = ref(0)            // tự động expose cho template
const inc = () => count.value++
<\/script>
<template><button @click="inc">{{ count }}</button></template>`),
        h3('toRef & toRefs — giữ reactivity khi destructure'),
        code('javascript', `
import { reactive, toRefs, toRef } from 'vue'
const state = reactive({ name: 'An', age: 20 })

// ❌ Mất reactivity:
const { name, age } = state

// ✅ toRefs: mỗi property thành ref vẫn liên kết với state
const { name, age } = toRefs(state)

// toRef: tạo ref cho MỘT property
const age = toRef(state, 'age')`),
        callout('pro', 'Pattern phổ biến: composable trả về <code>reactive</code> state nhưng dùng <code>toRefs</code> để người dùng destructure thoải mái mà không mất reactivity.'),
        h3('Các tiện ích khác'),
        table(
          ['API', 'Công dụng'],
          [
            ['<code>isRef / unref</code>', 'Kiểm tra / lấy giá trị ref'],
            ['<code>readonly</code>', 'Bản chỉ-đọc của reactive object'],
            ['<code>shallowRef / shallowReactive</code>', 'Chỉ reactive cấp 1 (tối ưu)'],
            ['<code>toRaw / markRaw</code>', 'Lấy object gốc / đánh dấu không reactive'],
            ['<code>watchPostEffect</code>', 'watchEffect chạy SAU khi DOM cập nhật']
          ]
        ),
        h3('🕳️ Pitfalls'),
        ul(
          'Destructure <code>reactive</code> trực tiếp → mất reactivity. Dùng <code>toRefs</code>.',
          'Dùng <code>reactive</code> rồi gán lại <code>state = {...}</code> → đứt liên kết.'
        )
      ]
    },
    {
      id: 'comp-api-composable',
      title: 'Composables (Custom Hooks)',
      blocks: [
        h2('Composables — tái sử dụng logic'),
        p('<strong>Composable</strong> là hàm dùng Composition API để đóng gói & tái sử dụng <em>logic có state</em>. Quy ước tên bắt đầu bằng <code>use</code>. Chính dự án này có <code>useTheme</code>, <code>useClipboard</code>, <code>useSearch</code>.'),
        h3('Ví dụ: useMouse'),
        code('javascript', `
// composables/useMouse.js
import { ref, onMounted, onUnmounted } from 'vue'

export function useMouse() {
  const x = ref(0), y = ref(0)
  const update = (e) => { x.value = e.pageX; y.value = e.pageY }
  onMounted(() => window.addEventListener('mousemove', update))
  onUnmounted(() => window.removeEventListener('mousemove', update))
  return { x, y }
}`),
        h3('Ví dụ: useFetch'),
        code('javascript', `
import { ref } from 'vue'
export function useFetch(url) {
  const data = ref(null), error = ref(null), loading = ref(true)
  fetch(url).then(r => r.json())
    .then(json => data.value = json)
    .catch(e => error.value = e)
    .finally(() => loading.value = false)
  return { data, error, loading }
}`),
        callout('react', 'Composables = <strong>custom hooks của React</strong>. Khác biệt: composable chạy trong <code>setup</code> (một lần), <strong>không có "Rules of Hooks"</strong> khắt khe.'),
        h3('Best Practices cho composable'),
        ul(
          'Đặt tên <code>useXxx</code>, một file một composable trong <code>composables/</code>.',
          'Trả về <code>ref</code> (hoặc <code>toRefs</code>) để giữ reactivity khi destructure.',
          'Nhận tham số linh hoạt; dùng <code>toValue()</code> / <code>unref()</code> để chuẩn hoá.',
          'Tự dọn dẹp side-effect trong <code>onUnmounted</code>.'
        ),
        h3('🎮 Demo: useCounter có min/max'),
        demo({
          title: 'useCounter composable',
          template: `
            <div class="space-y-2">
              <p class="text-3xl font-bold text-brand-500">{{ count }}</p>
              <div class="flex gap-2">
                <button @click="dec" class="px-3 py-1 rounded bg-slate-500/20">-</button>
                <button @click="inc" class="px-3 py-1 rounded bg-brand-500 text-white">+</button>
                <button @click="reset" class="px-3 py-1 rounded bg-slate-500/20">reset</button>
              </div>
              <p class="text-xs opacity-50">Giới hạn 0–10 (logic trong composable)</p>
            </div>`,
          setup: () => {
            function useCounter(init = 0, { min = 0, max = 10 } = {}) {
              const count = ref(init)
              const inc = () => { if (count.value < max) count.value++ }
              const dec = () => { if (count.value > min) count.value-- }
              const reset = () => (count.value = init)
              return { count, inc, dec, reset }
            }
            return useCounter(3)
          }
        }),
        h3('📝 Bài tập'),
        p('Viết composable <code>useLocalStorage(key, default)</code> đồng bộ một <code>ref</code> với localStorage qua <code>watch</code>.')
      ]
    }
  ]
}
