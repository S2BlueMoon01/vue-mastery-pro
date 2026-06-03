import { ref, computed } from 'vue'
import { h2, h3, p, ul, code, callout, table, demo } from '../blocks'

export default {
  section: '1. Introduction',
  lessons: [
    {
      id: 'intro-what',
      title: 'Vue.js là gì? So sánh React',
      blocks: [
        h2('Vue.js là gì?'),
        p('<strong>Vue.js</strong> (đọc là "view") là một <strong>progressive framework</strong> để xây dựng giao diện người dùng, do <strong>Evan You</strong> tạo năm 2014. "Progressive" nghĩa là bạn dùng được từ mức tối thiểu (một thẻ script CDN cho widget nhỏ) tới SPA/SSR full-stack quy mô lớn.'),
        ul(
          '<strong>Declarative Rendering</strong> — mô tả UI theo dữ liệu, Vue lo việc cập nhật DOM.',
          '<strong>Reactivity</strong> — dữ liệu đổi thì UI tự cập nhật, không cần setState.',
          '<strong>Single-File Component (.vue)</strong> — gói template, logic, style trong một file.'
        ),
        h3('Ví dụ tối giản nhất'),
        code('html', `
<div id="app">{{ message }}</div>

<script>
  const { createApp, ref } = Vue
  createApp({
    setup() {
      const message = ref('Xin chào Vue!')
      return { message }
    }
  }).mount('#app')
<\/script>`),
        h3('Vue vs React — bảng so sánh'),
        table(
          ['Tiêu chí', 'Vue 3', 'React'],
          [
            ['Cú pháp template', 'HTML template + directives', 'JSX (JavaScript)'],
            ['Reactivity', 'Tự động (Proxy), ref/reactive', 'Thủ công qua useState, immutable'],
            ['Re-render', 'Theo dõi dependency, chạy lại phần cần', 'Re-render cả component, cần memo'],
            ['Two-way binding', 'Có sẵn <code>v-model</code>', 'Tự làm value + onChange'],
            ['State management', 'Pinia (chính thức)', 'Redux/Zustand/Context (bên thứ 3)'],
            ['Style scoping', '<code>&lt;style scoped&gt;</code> built-in', 'CSS Modules / styled-components'],
            ['Độ dễ học', 'Dễ với người biết HTML', 'Cần quen JSX & tư duy JS']
          ]
        ),
        callout('react', 'Trong React bạn viết logic JS rồi "nhúng HTML" qua JSX. Vue làm ngược lại: viết HTML rồi "tăng cường" bằng directive. Cả hai dùng Virtual DOM, nhưng <strong>reactivity của Vue là tự động</strong> nên ít gặp lỗi "quên dependency" như trong <code>useEffect</code>.'),
        callout('pitfall', 'Đừng nhầm <strong>Vue 2</strong> và <strong>Vue 3</strong>. Vue 3 (2020) viết lại bằng TypeScript, dùng Proxy và Composition API. Code Vue 2 (<code>new Vue()</code>, <code>Vue.set</code>) đã lỗi thời — khoá này dạy 100% Vue 3.'),
        h3('🎮 Demo: Hello Vue'),
        p('Sửa <code>message</code> thành tên bạn rồi bấm Run.'),
        demo({
          title: 'Hello Vue',
          template: `
            <div>
              <p class="text-lg">{{ message }} 👋</p>
              <p class="text-sm opacity-60">Bạn đang học Vue năm {{ year }}.</p>
            </div>`,
          setup: () => ({ message: ref('Xin chào, tôi là Dev!'), year: ref(2026) })
        }),
        h3('📌 Tóm tắt'),
        ul(
          'Vue = progressive, declarative, reactive.',
          'Khác React chính ở template HTML + reactivity tự động.',
          'Luôn dùng Vue 3 + Composition API cho dự án mới.'
        )
      ]
    },
    {
      id: 'intro-api',
      title: 'Options API vs Composition API',
      blocks: [
        h2('Options API vs Composition API'),
        p('Vue 3 hỗ trợ <strong>hai phong cách viết component</strong>. Cùng một logic, hai cách thể hiện.'),
        h3('Options API (kiểu cũ, dễ cho người mới)'),
        code('javascript', `
export default {
  data() {
    return { count: 0 }
  },
  computed: {
    double() { return this.count * 2 }
  },
  methods: {
    increment() { this.count++ }
  },
  mounted() {
    console.log('component đã mount')
  }
}`),
        p('Logic chia theo <strong>loại</strong> (data, computed, methods...). Dễ hiểu nhưng khi component lớn, logic của một tính năng bị rải rác khắp các option.'),
        h3('Composition API + <script setup> (hiện đại, khuyến nghị)'),
        code('vue', `
<script setup>
import { ref, computed, onMounted } from 'vue'

const count = ref(0)
const double = computed(() => count.value * 2)
const increment = () => count.value++
onMounted(() => console.log('mounted'))
<\/script>

<template>
  <button @click="increment">{{ count }} (x2 = {{ double }})</button>
</template>`),
        callout('react', 'Composition API rất giống <strong>React Hooks</strong>: <code>ref</code> ≈ <code>useState</code>, <code>computed</code> ≈ <code>useMemo</code>, <code>watch/watchEffect</code> ≈ <code>useEffect</code>. Khác biệt lớn: <code>setup()</code> chỉ chạy <strong>một lần</strong>, không chạy lại mỗi render → không có "stale closure" và không cần mảng dependency.'),
        table(
          ['', 'Options API', 'Composition API'],
          [
            ['Phù hợp', 'Component nhỏ, người mới', 'Logic phức tạp, tái sử dụng'],
            ['Tổ chức code', 'Theo loại option', 'Theo tính năng'],
            ['Tái sử dụng logic', 'Mixins (dễ xung đột)', 'Composables (sạch)'],
            ['TypeScript', 'Hạn chế', 'Tuyệt vời'],
            ['<code>this</code>', 'Có, dễ nhầm', 'Không cần']
          ]
        ),
        callout('pro', '<strong>Khuyến nghị 2026:</strong> Dùng <code>&lt;script setup&gt;</code> + Composition API cho mọi dự án mới. Options API vẫn hợp lệ, không bị "deprecated".'),
        h3('🎮 Demo: Counter (Composition API)'),
        demo({
          title: 'Counter',
          template: `
            <div class="space-y-2">
              <p class="text-2xl font-bold">{{ count }}</p>
              <p class="text-sm text-brand-500">Gấp đôi: {{ double }} — {{ parity }}</p>
              <div class="flex gap-2">
                <button @click="count++" class="px-3 py-1 rounded bg-brand-500 text-white">+1</button>
                <button @click="count--" class="px-3 py-1 rounded bg-slate-500/30">-1</button>
              </div>
            </div>`,
          setup: () => {
            const count = ref(0)
            const double = computed(() => count.value * 2)
            const parity = computed(() => (count.value % 2 === 0 ? 'Chẵn' : 'Lẻ'))
            return { count, double, parity }
          }
        }),
        h3('📝 Bài tập'),
        p('Thêm nút "Giảm" và một computed báo "Chẵn"/"Lẻ" (đã có sẵn — thử thêm computed báo số dương/âm).'),
        h3('🕳️ Pitfalls'),
        ul(
          'Quên <code>.value</code> khi truy cập <code>ref</code> trong JS (template thì không cần).',
          'Trộn quá nhiều Options và Composition trong cùng component gây rối.'
        )
      ]
    }
  ]
}
