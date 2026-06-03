import { ref, reactive, computed, onMounted, onUnmounted } from 'vue'
import { h2, h3, p, ul, code, callout, table, demo } from '../blocks'

export default {
  section: '3. Fundamentals',
  lessons: [
    /* ---------- Template & Directives ---------- */
    {
      id: 'fund-template',
      title: 'Template Syntax & Directives',
      blocks: [
        h2('Template Syntax & Directives'),
        p('Template của Vue là HTML hợp lệ, được tăng cường bằng <strong>interpolation</strong> và <strong>directives</strong> (thuộc tính bắt đầu bằng <code>v-</code>).'),
        h3('Interpolation & Binding'),
        code('html', `
<!-- Text -->
<span>{{ message }}</span>
<span>{{ ok ? 'YES' : 'NO' }}</span>

<!-- Bind thuộc tính: v-bind hay viết tắt : -->
<img :src="url" :alt="title" />
<div :class="{ active: isActive, 'text-red': hasError }"></div>
<div :style="{ color: textColor, fontSize: size + 'px' }"></div>

<!-- HTML thô (cẩn thận XSS!) -->
<div v-html="rawHtml"></div>`),
        h3('Các directive cốt lõi'),
        table(
          ['Directive', 'Công dụng', 'Viết tắt'],
          [
            ['<code>v-if / v-else-if / v-else</code>', 'Render có điều kiện (thêm/xoá DOM)', '—'],
            ['<code>v-show</code>', 'Ẩn/hiện bằng CSS display', '—'],
            ['<code>v-for</code>', 'Lặp danh sách', '—'],
            ['<code>v-bind</code>', 'Bind attribute/prop', '<code>:</code>'],
            ['<code>v-on</code>', 'Lắng nghe sự kiện', '<code>@</code>'],
            ['<code>v-model</code>', 'Two-way binding', '—'],
            ['<code>v-html / v-text</code>', 'Set innerHTML / textContent', '—']
          ]
        ),
        h3('v-if vs v-show'),
        ul(
          '<code>v-if</code>: thêm/xoá element khỏi DOM. Rẻ khi ít đổi, hỗ trợ <code>v-else</code>.',
          '<code>v-show</code>: luôn render, chỉ đổi <code>display:none</code>. Rẻ khi toggle liên tục.'
        ),
        h3('v-for — luôn nhớ :key'),
        code('html', `
<ul>
  <li v-for="(item, index) in items" :key="item.id">
    {{ index }} - {{ item.name }}
  </li>
</ul>

<!-- Lặp object -->
<div v-for="(value, key, i) in obj" :key="key">{{ key }}: {{ value }}</div>`),
        callout('pitfall', '<strong>Không bao giờ</strong> đặt <code>v-if</code> và <code>v-for</code> trên cùng một thẻ. Hãy lọc bằng <code>computed</code> trước. Và <strong>luôn</strong> dùng <code>:key</code> ổn định (id), tránh <code>index</code> khi danh sách đổi thứ tự.'),
        h3('Modifiers (bổ ngữ)'),
        code('html', `
<form @submit.prevent="onSubmit">   <!-- preventDefault -->
<button @click.stop="...">          <!-- stopPropagation -->
<input @keyup.enter="search">       <!-- chỉ phím Enter -->
<button @click.once="...">          <!-- chạy 1 lần -->

<input v-model.trim="name">         <!-- bỏ khoảng trắng -->
<input v-model.number="age">        <!-- ép kiểu số -->
<input v-model.lazy="text">         <!-- sync khi change -->`),
        h3('🎮 Demo: Directives sống động'),
        demo({
          title: 'Directives',
          template: `
            <div class="space-y-3">
              <label class="flex items-center gap-2 text-sm">
                <input type="checkbox" v-model="show"> Hiển thị danh sách
              </label>
              <input v-model.trim="filter" placeholder="Lọc theo tên..."
                class="w-full px-3 py-1.5 rounded bg-slate-500/10 border border-slate-500/30 text-sm">
              <ul v-show="show" class="space-y-1">
                <li v-for="t in filtered" :key="t.id"
                  :class="['px-3 py-1.5 rounded text-sm flex justify-between', t.done ? 'bg-brand-500/20 text-brand-500 line-through' : 'bg-slate-500/10']">
                  <span>{{ t.name }}</span>
                  <button @click="t.done = !t.done" class="text-xs text-brand-500">toggle</button>
                </li>
                <li v-if="filtered.length === 0" class="opacity-50 text-sm">Không có kết quả.</li>
              </ul>
            </div>`,
          setup: () => {
            const show = ref(true)
            const filter = ref('')
            const tasks = reactive([
              { id: 1, name: 'Học v-for', done: true },
              { id: 2, name: 'Học v-model', done: false },
              { id: 3, name: 'Học computed', done: false }
            ])
            const filtered = computed(() =>
              tasks.filter((t) => t.name.toLowerCase().includes(filter.value.toLowerCase()))
            )
            return { show, filter, tasks, filtered }
          }
        }),
        h3('📌 Tóm tắt'),
        ul(
          '<code>:</code> = v-bind, <code>@</code> = v-on.',
          '<code>v-if</code> toggle ít, <code>v-show</code> toggle nhiều.',
          '<code>v-for</code> luôn kèm <code>:key</code> duy nhất & ổn định.'
        )
      ]
    },

    /* ---------- Reactivity ---------- */
    {
      id: 'fund-reactivity',
      title: 'Reactivity: ref, reactive, computed, watch',
      blocks: [
        h2('Hệ thống Reactivity'),
        p('Trái tim của Vue. Vue 3 dùng <strong>JavaScript Proxy</strong> để theo dõi mọi truy cập/thay đổi dữ liệu và tự động cập nhật UI + chạy lại effect liên quan.'),
        h3('ref() — cho giá trị đơn lẻ'),
        code('javascript', `
import { ref } from 'vue'

const count = ref(0)        // bọc giá trị trong { value }
console.log(count.value)    // 0 — trong JS phải dùng .value
count.value++               // cập nhật → UI re-render
// Trong template KHÔNG cần .value: {{ count }}`),
        h3('reactive() — cho object/array'),
        code('javascript', `
import { reactive } from 'vue'

const state = reactive({ user: { name: 'An', age: 20 }, todos: [] })
state.user.age++            // truy cập trực tiếp
state.todos.push('mới')`),
        table(
          ['', '<code>ref</code>', '<code>reactive</code>'],
          [
            ['Dùng cho', 'Mọi kiểu', 'Chỉ object/array'],
            ['Truy cập JS', 'Cần <code>.value</code>', 'Trực tiếp'],
            ['Gán lại toàn bộ', 'OK', 'Mất reactivity'],
            ['Destructure', 'An toàn', 'Mất reactivity (cần <code>toRefs</code>)']
          ]
        ),
        callout('pro', 'Kinh nghiệm: <strong>ưu tiên <code>ref</code></strong> cho mọi thứ để nhất quán. Chỉ dùng <code>reactive</code> khi nhóm nhiều giá trị liên quan và không cần gán lại toàn bộ.'),
        h3('computed() — giá trị dẫn xuất, có cache'),
        code('javascript', `
const firstName = ref('Nguyễn')
const lastName = ref('An')
// computed CHỈ tính lại khi dependency đổi → có cache
const fullName = computed(() => firstName.value + ' ' + lastName.value)

// writable computed:
const full = computed({
  get: () => firstName.value + ' ' + lastName.value,
  set: (v) => { [firstName.value, lastName.value] = v.split(' ') }
})`),
        callout('pitfall', 'Đừng tạo side-effect (gọi API, đổi state khác) trong <code>computed</code>. Computed phải <strong>thuần</strong> và chỉ trả về giá trị. Side-effect dùng <code>watch</code>.'),
        h3('watch() & watchEffect()'),
        code('javascript', `
watch(count, (newVal, oldVal) => console.log(oldVal, '→', newVal))
watch([a, b], ([newA, newB]) => {})
watch(() => state.user.age, (age) => {})   // watch property: dùng getter
watch(source, cb, { immediate: true, deep: true, flush: 'post' })

// watchEffect tự gom dependency, chạy ngay:
watchEffect((onCleanup) => {
  const timer = setInterval(() => {}, 1000)
  onCleanup(() => clearInterval(timer))
})`),
        callout('react', '<code>watch</code> ≈ <code>useEffect</code> với dependency tường minh; <code>watchEffect</code> ≈ <code>useEffect</code> tự suy dependency. Vue theo dõi <strong>chính xác ở mức property</strong>, không re-run thừa, không lo stale closure.'),
        table(
          ['', 'watch', 'watchEffect'],
          [
            ['Khai báo nguồn', 'Tường minh', 'Tự động'],
            ['Chạy lần đầu', 'Không (trừ immediate)', 'Có ngay'],
            ['Truy cập old/new', 'Có cả hai', 'Chỉ giá trị hiện tại']
          ]
        ),
        h3('🎮 Demo: Giỏ hàng reactive'),
        demo({
          title: 'Reactivity',
          template: `
            <div class="space-y-2">
              <div v-for="p in cart" :key="p.id" class="flex items-center gap-2 text-sm">
                <span class="flex-1">{{ p.name }}</span>
                <button @click="p.qty > 0 && p.qty--" class="px-2 bg-slate-500/20 rounded">-</button>
                <span class="w-6 text-center">{{ p.qty }}</span>
                <button @click="p.qty++" class="px-2 bg-brand-500 text-white rounded">+</button>
                <span class="w-24 text-right text-brand-500">{{ (p.price*p.qty).toLocaleString() }}đ</span>
              </div>
              <div class="border-t pt-2 flex justify-between font-bold" style="border-color: var(--border)">
                <span>Tổng ({{ totalQty }} món)</span>
                <span class="text-brand-500">{{ total.toLocaleString() }}đ</span>
              </div>
            </div>`,
          setup: () => {
            const cart = reactive([
              { id: 1, name: 'Vue Course', price: 299000, qty: 1 },
              { id: 2, name: 'Sticker', price: 25000, qty: 2 }
            ])
            const total = computed(() => cart.reduce((s, p) => s + p.price * p.qty, 0))
            const totalQty = computed(() => cart.reduce((s, p) => s + p.qty, 0))
            return { cart, total, totalQty }
          }
        }),
        h3('🕳️ Pitfalls'),
        ul(
          'Quên <code>.value</code> → so sánh/đổi nhầm chính object ref.',
          'Destructure <code>reactive</code> làm mất reactivity → dùng <code>toRefs</code>.',
          '<code>watch</code> trên reactive nested cần <code>{ deep: true }</code> hoặc getter.'
        )
      ]
    },

    /* ---------- Props & Events ---------- */
    {
      id: 'fund-props',
      title: 'Props & Events',
      blocks: [
        h2('Props & Events — giao tiếp cha ↔ con'),
        p('Nguyên tắc vàng: <strong>props xuống (cha → con), events lên (con → cha)</strong> — "one-way data flow".'),
        h3('Khai báo & truyền props'),
        code('vue', `
<!-- Con: UserCard.vue -->
<script setup>
const props = defineProps({
  name: { type: String, required: true },
  age:  { type: Number, default: 0 },
  tags: { type: Array, default: () => [] }   // default mảng/obj phải qua factory
})
<\/script>
<template><div>{{ props.name }} ({{ age }})</div></template>`),
        code('html', `<!-- Cha --><UserCard name="An" :age="20" :tags="['vip','new']" />`),
        h3('Emit sự kiện lên cha'),
        code('vue', `
<script setup>
const emit = defineEmits(['update', 'delete'])
const save = () => emit('update', { id: 1, name: 'mới' })   // gửi kèm payload
<\/script>`),
        code('html', `<!-- Cha --><UserForm @update="onUpdate" @delete="onDelete" />`),
        h3('v-model trên component (Vue 3.4+)'),
        code('vue', `
<script setup>
const model = defineModel()          // = prop modelValue + emit update:modelValue
const name = defineModel('name')     // v-model:name
<\/script>
<template><input v-model="model"></template>`),
        callout('react', 'Props giống hệt React. Thay vì callback <code>onChange</code>, Vue dùng <strong>events</strong> (<code>emit</code>). <code>v-model</code> là "đường tắt" cho cặp prop + event mà React không có sẵn.'),
        callout('pitfall', '<strong>Không mutate props trong con!</strong> Props read-only. Cần sửa thì copy vào <code>ref</code> nội bộ hoặc emit yêu cầu cha cập nhật.'),
        h3('🎮 Demo: Like button'),
        demo({
          title: 'Props + Emit',
          template: `
            <div class="space-y-2">
              <p class="text-sm">Bài viết được thích: <b class="text-brand-500">{{ likes }}</b> lần</p>
              <button @click="likes++" class="px-4 py-1.5 rounded-full bg-pink-500/20 text-pink-500 border border-pink-500/40 hover:bg-pink-500/30">
                ❤️ Thích ({{ likes }})
              </button>
              <p v-if="likes >= 5" class="text-xs text-amber-500">🔥 Bài viết đang hot!</p>
            </div>`,
          setup: () => ({ likes: ref(0) })
        }),
        h3('📌 Cheatsheet'),
        table(
          ['Macro', 'Tác dụng'],
          [
            ['<code>defineProps</code>', 'Khai báo props nhận vào'],
            ['<code>defineEmits</code>', 'Khai báo sự kiện phát ra'],
            ['<code>defineModel</code>', 'Tạo v-model 2 chiều (3.4+)'],
            ['<code>withDefaults</code>', 'Default cho props khi dùng TS']
          ]
        )
      ]
    },

    /* ---------- Slots ---------- */
    {
      id: 'fund-slots',
      title: 'Slots, Named & Scoped Slots',
      blocks: [
        h2('Slots — phân phối nội dung'),
        p('Slot cho phép component cha "tiêm" nội dung vào con — giống <code>children</code> của React nhưng mạnh hơn.'),
        h3('Slot mặc định'),
        code('vue', `
<!-- Con: Card.vue -->
<template>
  <div class="card">
    <slot>Nội dung mặc định nếu cha không truyền gì</slot>
  </div>
</template>`),
        code('html', `<!-- Cha --><Card><p>Nội dung tuỳ ý</p></Card>`),
        h3('Named Slots — nhiều "khe"'),
        code('vue', `
<!-- Con -->
<template>
  <div>
    <header><slot name="header" /></header>
    <main><slot /></main>
    <footer><slot name="footer" /></footer>
  </div>
</template>`),
        code('html', `
<!-- Cha: #ten là viết tắt của v-slot:ten -->
<Layout>
  <template #header><h1>Tiêu đề</h1></template>
  <p>Nội dung chính (default slot)</p>
  <template #footer>© 2026</template>
</Layout>`),
        h3('Scoped Slots — con truyền dữ liệu ngược lên cho cha render'),
        code('vue', `
<!-- Con: con quản lý data, cha quyết định hiển thị -->
<template>
  <ul>
    <li v-for="item in items" :key="item.id">
      <slot :item="item" />   <!-- truyền data ra slot -->
    </li>
  </ul>
</template>`),
        code('html', `
<!-- Cha nhận data qua slot props -->
<List :items="users">
  <template #default="{ item }">
    <strong>{{ item.name }}</strong> - {{ item.email }}
  </template>
</List>`),
        callout('react', 'Scoped slot chính là <strong>render props</strong> của React nhưng cú pháp gọn hơn. Con kiểm soát logic/dữ liệu, cha kiểm soát hiển thị — pattern cực mạnh cho Table, List, Dropdown.'),
        h3('🎮 Demo: Render danh sách qua slot'),
        demo({
          title: 'Scoped Slot',
          template: `
            <div class="space-y-1">
              <div v-for="u in users" :key="u.id" class="flex items-center gap-2 text-sm bg-slate-500/10 rounded px-3 py-1.5">
                <span class="w-7 h-7 rounded-full bg-brand-500/30 text-brand-500 grid place-items-center font-bold">{{ u.name[0] }}</span>
                <span class="flex-1 font-medium">{{ u.name }}</span>
                <span :class="['text-xs px-2 py-0.5 rounded', u.vip ? 'bg-amber-500/20 text-amber-500':'bg-slate-500/20 opacity-70']">
                  {{ u.vip ? 'VIP' : 'Thường' }}
                </span>
              </div>
            </div>`,
          setup: () => ({
            users: ref([
              { id: 1, name: 'An', vip: true },
              { id: 2, name: 'Bình', vip: false },
              { id: 3, name: 'Cường', vip: true }
            ])
          })
        }),
        h3('🕳️ Pitfalls'),
        ul(
          'Quên <code>name</code> → tất cả đổ vào default slot.',
          'Dùng <code>v-slot</code> trên element thường — chỉ dùng trên <code>&lt;template&gt;</code> hoặc component.'
        )
      ]
    },

    /* ---------- Lifecycle ---------- */
    {
      id: 'fund-lifecycle',
      title: 'Lifecycle Hooks',
      blocks: [
        h2('Vòng đời Component (Lifecycle)'),
        p('Mỗi component trải qua: <strong>tạo → mount → cập nhật → huỷ</strong>. Vue cung cấp hook để xen vào từng giai đoạn.'),
        table(
          ['Giai đoạn', 'Options API', 'Composition API', 'Dùng để'],
          [
            ['Đã mount', '<code>mounted</code>', '<code>onMounted</code>', 'Gọi API, truy cập DOM, init thư viện'],
            ['Đã update', '<code>updated</code>', '<code>onUpdated</code>', 'Sau khi DOM đổi (cẩn thận vòng lặp)'],
            ['Trước huỷ', '<code>beforeUnmount</code>', '<code>onBeforeUnmount</code>', 'Dọn dẹp'],
            ['Đã huỷ', '<code>unmounted</code>', '<code>onUnmounted</code>', 'Clear timer, listener, socket']
          ]
        ),
        code('javascript', `
import { onMounted, onUnmounted } from 'vue'

onMounted(() => {
  fetchData()                                  // nơi lý tưởng để fetch
  window.addEventListener('resize', onResize)
})
onUnmounted(() => {
  window.removeEventListener('resize', onResize) // DỌN DẸP tránh memory leak!
})`),
        callout('react', '<code>onMounted</code> ≈ <code>useEffect(fn, [])</code>. <code>onUnmounted</code> ≈ hàm cleanup <code>return () =&gt; {}</code>. Trong Vue mỗi hook là một API riêng, rõ ràng hơn.'),
        callout('pitfall', 'Luôn <strong>dọn dẹp</strong> trong <code>onUnmounted</code> những gì bạn tạo (timer, listener, subscription, WebSocket). Quên là nguyên nhân #1 gây memory leak.'),
        h3('🎮 Demo: Đồng hồ + cleanup interval'),
        demo({
          title: 'Lifecycle',
          template: `
            <div class="space-y-2">
              <p class="text-sm opacity-70">Component này tạo setInterval khi mount.</p>
              <p class="text-3xl font-mono text-brand-500">{{ seconds }}s</p>
              <p class="text-xs opacity-50">Đã mount lúc: {{ mountedAt }}</p>
            </div>`,
          setup: () => {
            const seconds = ref(0)
            const mountedAt = ref('—')
            let timer
            onMounted(() => {
              mountedAt.value = new Date().toLocaleTimeString()
              timer = setInterval(() => seconds.value++, 1000)
            })
            onUnmounted(() => clearInterval(timer))
            return { seconds, mountedAt }
          }
        }),
        h3('📌 Tóm tắt'),
        ul(
          'Fetch data & DOM → <code>onMounted</code>.',
          'Dọn dẹp → <code>onUnmounted</code>.',
          'Còn có <code>onActivated/onDeactivated</code> (KeepAlive) và <code>onErrorCaptured</code>.'
        )
      ]
    }
  ]
}
