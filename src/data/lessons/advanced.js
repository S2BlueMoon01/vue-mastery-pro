import { ref } from 'vue'
import { h2, h3, p, ul, code, callout, table, demo } from '../blocks'

export default {
  section: '10. Advanced Topics',
  lessons: [
    {
      id: 'adv-directive-plugin',
      title: 'Custom Directives & Plugins',
      blocks: [
        h2('Custom Directives'),
        p('Khi cần thao tác DOM cấp thấp tái sử dụng (focus, click-outside, lazy-load ảnh, tooltip), tạo directive riêng.'),
        code('javascript', `
// Directive v-focus
const vFocus = { mounted: (el) => el.focus() }
app.directive('focus', vFocus)   // đăng ký global trong main.js
// Trong script setup: biến tên 'vFocus' tự thành directive 'v-focus'`),
        code('javascript', `
// v-click-outside cho dropdown/modal
app.directive('click-outside', {
  mounted(el, binding) {
    el._handler = (e) => { if (!el.contains(e.target)) binding.value(e) }
    document.addEventListener('click', el._handler)
  },
  unmounted(el) { document.removeEventListener('click', el._handler) }
})
// Dùng: <div v-click-outside="close">`),
        p('Hook của directive: <code>created, beforeMount, mounted, beforeUpdate, updated, beforeUnmount, unmounted</code>.'),
        h2('Plugins'),
        p('Plugin đóng gói chức năng cấp app (đăng ký global component, directive, provide, thêm method). Pinia, Vue Router, vue-i18n đều là plugin (<code>app.use()</code>).'),
        code('javascript', `
// plugins/i18n.js
export default {
  install(app, options) {
    app.config.globalProperties.$t = (key) => options.messages[key] || key
    app.provide('i18n', options)
    app.component('Trans', TransComponent)
  }
}
// main.js
app.use(myPlugin, { messages: { hello: 'Xin chào' } })`),
        callout('react', 'Vue plugin ≈ thư viện cung cấp Provider + hooks trong React.')
      ]
    },
    {
      id: 'adv-render-transition',
      title: 'Render Functions, JSX & Transitions',
      blocks: [
        h2('Render Functions & JSX'),
        p('Khi template không đủ linh hoạt (component lập trình động, thư viện UI), dùng <code>h()</code> (hyperscript) hoặc JSX.'),
        code('javascript', `
import { h } from 'vue'
export default {
  props: ['level'],
  setup(props, { slots }) {
    // Render heading động <h1>..<h6>
    return () => h('h' + props.level, {}, slots.default())
  }
}`),
        code('jsx', `
// JSX (cần @vitejs/plugin-vue-jsx)
export default defineComponent({
  setup() {
    const count = ref(0)
    return () => <button onClick={() => count.value++}>Count: {count.value}</button>
  }
})`),
        callout('pro', '<code>h(type, props, children)</code>. 90% trường hợp template là đủ & tối ưu hơn. Chỉ dùng render function khi thực sự cần logic render động.'),
        h2('Transition & Animation'),
        code('html', `
<Transition name="fade">
  <p v-if="show">Hello</p>
</Transition>

<TransitionGroup name="list" tag="ul">
  <li v-for="item in items" :key="item.id">{{ item.name }}</li>
</TransitionGroup>`),
        code('css', `
.fade-enter-active, .fade-leave-active { transition: opacity .3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
/* enter-from → enter-to (active), leave-from → leave-to (active) */`),
        h3('🎮 Demo: Fade transition'),
        demo({
          title: 'Transition',
          template: `
            <div>
              <button @click="show=!show" class="px-3 py-1 rounded bg-brand-500 text-white text-sm mb-3">Toggle</button>
              <transition name="fade">
                <div v-if="show" class="bg-slate-500/10 rounded p-4 text-sm">✨ Nội dung xuất hiện mượt mà nhờ &lt;Transition&gt;!</div>
              </transition>
            </div>`,
          setup: () => ({ show: ref(true) })
        })
      ]
    },
    {
      id: 'adv-testing-perf',
      title: 'Testing & Performance',
      blocks: [
        h2('Testing với Vitest + Vue Test Utils'),
        code('javascript', `
import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import Counter from './Counter.vue'

describe('Counter', () => {
  it('tăng khi click', async () => {
    const wrapper = mount(Counter)
    expect(wrapper.text()).toContain('0')
    await wrapper.find('button').trigger('click')
    expect(wrapper.text()).toContain('1')
  })
  it('nhận prop & emit', async () => {
    const wrapper = mount(Counter, { props: { start: 5 } })
    await wrapper.find('button').trigger('click')
    expect(wrapper.emitted('change')[0]).toEqual([6])
  })
})`),
        ul(
          '<strong>Vitest</strong>: test runner siêu nhanh, tích hợp Vite, API giống Jest.',
          '<strong>Vue Test Utils</strong>: <code>mount</code>/<code>shallowMount</code>, <code>find</code>, <code>trigger</code>, <code>emitted</code>.',
          '<strong>Cypress/Playwright</strong>: E2E test (test cả luồng người dùng).'
        ),
        h2('Performance Optimization'),
        table(
          ['Kỹ thuật', 'Khi nào dùng'],
          [
            ['<code>shallowRef / shallowReactive</code>', 'State lớn không cần reactive sâu'],
            ['<code>markRaw</code>', 'Object không bao giờ cần reactive (map, chart instance)'],
            ['<code>v-once</code>', 'Render một lần, không cập nhật'],
            ['<code>v-memo</code>', 'Bỏ qua re-render nếu dependency không đổi'],
            ['Async component + lazy route', 'Code-splitting giảm bundle'],
            ['Virtual scrolling', 'Danh sách hàng nghìn item'],
            ['<code>computed</code> (có cache)', 'Tránh tính toán lặp trong template']
          ]
        ),
        code('html', `
<header v-once>{{ expensiveTitle }}</header>

<div v-for="item in list" :key="item.id" v-memo="[item.id, item.id === selected]">
  ...
</div>`),
        callout('react', 'Vue ít cần tối ưu re-render thủ công hơn React vì reactivity theo dõi chính xác dependency. <code>v-memo</code> ≈ <code>React.memo</code>, <code>computed</code> ≈ <code>useMemo</code> nhưng tự động cache.'),
        callout('pitfall', 'Đừng tối ưu sớm! Đo bằng Vue Devtools / Lighthouse trước. <code>shallowRef</code>/<code>markRaw</code> dùng sai chỗ gây bug "UI không cập nhật".')
      ]
    },
    {
      id: 'adv-ssr-ts',
      title: 'SSR (Nuxt 3) & TypeScript',
      blocks: [
        h2('Server-Side Rendering với Nuxt 3'),
        p('<strong>Nuxt 3</strong> là meta-framework cho Vue (giống Next.js cho React).'),
        ul(
          '<strong>SSR / SSG / ISR</strong> — render server giúp SEO & tốc độ tải đầu tốt.',
          '<strong>File-based routing</strong> — file trong <code>pages/</code> tự thành route.',
          '<strong>Auto-import</strong> — components, composables tự import.',
          '<strong>Server API routes</strong> — viết backend trong <code>server/api/</code>.',
          '<code>useFetch</code>, <code>useAsyncData</code>, <code>useState</code> SSR-friendly.'
        ),
        code('vue', `
<!-- pages/users/[id].vue trong Nuxt -->
<script setup>
const route = useRoute()
const { data: user } = await useFetch(\`/api/users/\${route.params.id}\`)
<\/script>
<template><h1>{{ user.name }}</h1></template>`),
        callout('react', 'Nuxt 3 ≈ Next.js. Dùng khi cần SEO (landing, blog, e-commerce). SPA Vue thuần phù hợp dashboard/app nội bộ.'),
        h2('TypeScript với Vue'),
        code('vue', `
<script setup lang="ts">
import { ref } from 'vue'
interface User { id: number; name: string; email?: string }

const props = defineProps<{ user: User; count?: number }>()
withDefaults(defineProps<{ count?: number }>(), { count: 0 })

const emit = defineEmits<{
  (e: 'update', value: User): void
  (e: 'delete', id: number): void
}>()

const list = ref<User[]>([])
const selected = ref<User | null>(null)
<\/script>`),
        ul(
          'Dùng <code>defineProps&lt;T&gt;()</code> / <code>defineEmits&lt;T&gt;()</code> với type thay vì object runtime.',
          '<code>ref&lt;Type&gt;()</code>, <code>PropType</code> (cho Options API).',
          'Bật <code>vue-tsc</code> để type-check template; Volar cho IntelliSense.'
        )
      ]
    }
  ]
}
