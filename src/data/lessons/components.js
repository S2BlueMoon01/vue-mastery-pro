import { ref } from 'vue'
import { h2, h3, p, ul, code, callout, table, demo } from '../blocks'

export default {
  section: '4. Components Deep Dive',
  lessons: [
    {
      id: 'comp-comm',
      title: 'Giao tiếp giữa Components',
      blocks: [
        h2('Các cách giao tiếp giữa components'),
        table(
          ['Quan hệ', 'Kỹ thuật'],
          [
            ['Cha → Con', '<code>props</code>'],
            ['Con → Cha', '<code>emit</code>'],
            ['Hai chiều', '<code>v-model</code> / <code>defineModel</code>'],
            ['Tổ tiên → hậu duệ (nhiều cấp)', '<code>provide / inject</code>'],
            ['Bất kỳ ↔ bất kỳ', '<strong>Pinia store</strong> hoặc event bus (mitt)']
          ]
        ),
        h3('provide / inject — tránh "prop drilling"'),
        code('javascript', `
// Tổ tiên cung cấp
import { provide, ref } from 'vue'
const theme = ref('dark')
provide('theme', theme)                       // key, value (nên là ref để reactive)
provide('toggle', () => theme.value = theme.value === 'dark' ? 'light' : 'dark')

// Hậu duệ (bất kể sâu mấy cấp) nhận
import { inject } from 'vue'
const theme = inject('theme', 'light')        // có default
const toggle = inject('toggle')`),
        callout('react', '<code>provide/inject</code> ≈ React Context (<code>createContext</code> + <code>useContext</code>). Cú pháp Vue gọn hơn, mặc định reactive nếu provide một ref.'),
        h3('Event bus với mitt'),
        code('javascript', `
// npm i mitt
import mitt from 'mitt'
export const emitter = mitt()

emitter.emit('user:login', { id: 1 })          // phát
emitter.on('user:login', (user) => {})         // nghe
onUnmounted(() => emitter.off('user:login', handler))  // nhớ off!`),
        callout('warn', 'Event bus dễ gây "spaghetti" khó debug. Với state dùng chung hãy ưu tiên <strong>Pinia</strong>. Chỉ dùng mitt cho sự kiện one-off thực sự rời rạc.'),
        callout('pitfall', '<strong>Prop drilling</strong>: truyền prop qua 5-6 cấp trung gian không dùng đến. Dấu hiệu cần chuyển sang <code>provide/inject</code> hoặc Pinia.'),
        h3('🎮 Demo: Toggle theme (giả lập provide/inject)'),
        demo({
          title: 'provide/inject',
          template: `
            <div :class="['rounded-lg p-4 transition', dark ? 'bg-slate-800 text-slate-100':'bg-amber-50 text-slate-900']">
              <p class="text-sm mb-2">Theme hiện tại: <b>{{ dark ? 'Dark' : 'Light' }}</b></p>
              <button @click="dark = !dark" class="px-3 py-1 rounded bg-brand-500 text-white text-sm">Đổi theme</button>
            </div>`,
          setup: () => ({ dark: ref(true) })
        })
      ]
    },
    {
      id: 'comp-dynamic',
      title: 'Dynamic & Async Components',
      blocks: [
        h2('Dynamic Components'),
        p('Đổi component hiển thị động bằng <code>&lt;component :is="..."&gt;</code> — lý tưởng cho tabs, wizard, dashboard widgets.'),
        code('vue', `
<script setup>
import Home from './Home.vue'
import Profile from './Profile.vue'
import { shallowRef } from 'vue'

const current = shallowRef(Home)   // shallowRef cho component!
<\/script>
<template>
  <button @click="current = Home">Home</button>
  <button @click="current = Profile">Profile</button>
  <component :is="current" />
</template>`),
        callout('pro', 'Dùng <code>shallowRef</code> (không phải <code>ref</code>) để giữ component — tránh Vue reactive hoá sâu định nghĩa component (vô nghĩa & tốn hiệu năng).'),
        h3('Async Components — code-splitting'),
        code('javascript', `
import { defineAsyncComponent } from 'vue'

const Heavy = defineAsyncComponent(() => import('./HeavyChart.vue'))

const Heavy = defineAsyncComponent({
  loader: () => import('./HeavyChart.vue'),
  loadingComponent: Spinner,
  errorComponent: ErrorBox,
  delay: 200, timeout: 5000
})`),
        callout('react', '<code>defineAsyncComponent</code> ≈ <code>React.lazy</code> + <code>Suspense</code>. Component chỉ tải khi cần → giảm bundle ban đầu.'),
        h3('🎮 Demo: Tabs động'),
        demo({
          title: 'Dynamic Component',
          template: `
            <div>
              <div class="flex gap-2 mb-3">
                <button v-for="t in tabs" :key="t" @click="active=t"
                  :class="['px-3 py-1 rounded text-sm', active===t?'bg-brand-500 text-white':'bg-slate-500/15']">{{ t }}</button>
              </div>
              <div class="bg-slate-500/10 rounded p-4 text-sm" :key="active">
                <p v-if="active==='Home'">🏠 Trang chủ: chào mừng bạn!</p>
                <p v-else-if="active==='Profile'">👤 Hồ sơ: tên An, lập trình viên.</p>
                <p v-else>⚙️ Cài đặt: dark mode đang bật.</p>
              </div>
            </div>`,
          setup: () => ({ tabs: ref(['Home', 'Profile', 'Settings']), active: ref('Home') })
        })
      ]
    },
    {
      id: 'comp-builtin',
      title: 'KeepAlive, Teleport, Suspense',
      blocks: [
        h2('3 component tích hợp quan trọng'),
        h3('<KeepAlive> — giữ state khi chuyển component'),
        code('html', `
<KeepAlive>
  <component :is="current" />
</KeepAlive>

<KeepAlive :include="['Home','List']" :max="10">
  <component :is="current" />
</KeepAlive>`),
        p('Component bên trong dùng hook <code>onActivated</code> / <code>onDeactivated</code> thay vì mount/unmount.'),
        h3('<Teleport> — "dịch chuyển" DOM ra nơi khác'),
        p('Render nội dung ở vị trí khác trong cây DOM (thường là <code>body</code>) — hoàn hảo cho modal, tooltip để tránh bị <code>overflow:hidden</code> hay <code>z-index</code> của cha cản trở.'),
        code('html', `
<Teleport to="body">
  <div class="modal" v-if="open">Modal render thẳng vào &lt;body&gt;!</div>
</Teleport>`),
        callout('react', '<code>Teleport</code> ≈ <code>ReactDOM.createPortal</code>. Logic vẫn ở chỗ cũ (state, event hoạt động) nhưng DOM nhảy ra ngoài. Modal "Chứng chỉ" của khoá này dùng đúng Teleport.'),
        h3('<Suspense> — chờ async (experimental)'),
        code('html', `
<Suspense>
  <template #default><AsyncComponentCanFetch /></template>
  <template #fallback><Spinner /></template>
</Suspense>`),
        h3('🎮 Demo: Modal'),
        demo({
          title: 'Modal (Teleport)',
          template: `
            <div>
              <button @click="open=true" class="px-3 py-1.5 rounded bg-brand-500 text-white text-sm">Mở Modal</button>
              <div v-if="open" class="fixed inset-0 z-50 grid place-items-center bg-black/60" @click.self="open=false">
                <div class="bg-slate-800 text-slate-100 rounded-xl p-6 max-w-sm border border-slate-600">
                  <h4 class="font-bold mb-2">🎉 Đây là Modal</h4>
                  <p class="text-sm text-slate-300 mb-4">Trong app thật, nó được Teleport thẳng vào body.</p>
                  <button @click="open=false" class="px-3 py-1 rounded bg-slate-700 text-sm">Đóng</button>
                </div>
              </div>
            </div>`,
          setup: () => ({ open: ref(false) })
        }),
        h3('🕳️ Pitfalls'),
        ul(
          'Quên <code>KeepAlive</code> → form người dùng nhập bị mất khi chuyển tab.',
          'Modal bị "kẹt" trong cha có <code>overflow:hidden</code> → dùng <code>Teleport to="body"</code>.',
          '<code>Suspense</code> còn experimental, cân nhắc kỹ khi production.'
        )
      ]
    }
  ]
}
