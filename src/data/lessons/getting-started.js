import { h2, h3, p, ul, code, callout, table } from '../blocks'

export default {
  section: '2. Getting Started',
  lessons: [
    {
      id: 'gs-setup',
      title: 'Cài đặt: Vite, CDN, Devtools',
      blocks: [
        h2('Cài đặt môi trường'),
        h3('Cách 1: Vite (khuyến nghị cho dự án thật)'),
        p('<strong>Vite</strong> là build tool siêu nhanh (do chính Evan You tạo). Chính dự án bạn đang xem được tạo theo cách này.'),
        code('bash', `
# Yêu cầu Node 18+
npm create vue@latest

# CLI sẽ hỏi: TypeScript? Router? Pinia? Vitest? ESLint?
cd ten-du-an
npm install
npm run dev      # dev server (HMR cực nhanh)
npm run build    # build production vào /dist`),
        h3('Cách 2: CDN (prototype / học nhanh / nhúng widget)'),
        code('html', `
<div id="app">{{ msg }}</div>
<script src="https://unpkg.com/vue@3/dist/vue.global.js"><\/script>
<script>
  Vue.createApp({
    setup() { return { msg: Vue.ref('Chạy từ CDN!') } }
  }).mount('#app')
<\/script>`),
        h3('Cấu trúc project chuẩn (chính dự án này)'),
        code('text', `
vue-mastery-pro/
├─ public/                 # tài nguyên tĩnh
├─ src/
│  ├─ assets/              # css, ảnh được build (main.css)
│  ├─ components/          # component tái sử dụng
│  │  ├─ layout/           # AppSidebar, AppTopbar, SearchBar
│  │  ├─ lesson/           # CodeBlock, DemoRunner, Callout...
│  │  └─ ui/               # ThemeToggle, ProgressBar
│  ├─ composables/         # useTheme, useClipboard, useSearch...
│  ├─ stores/              # Pinia stores (course.js)
│  ├─ router/              # cấu hình Vue Router
│  ├─ data/                # nội dung khoá học (curriculum + lessons)
│  ├─ views/               # component cấp trang (LessonView, NotFound)
│  ├─ utils/               # hàm thuần (html.js)
│  ├─ App.vue              # root component (layout)
│  └─ main.js              # entry point
├─ index.html
├─ vite.config.js
├─ tailwind.config.js
└─ package.json`),
        h3('main.js — entry point'),
        code('javascript', `
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './assets/main.css'

const app = createApp(App)
app.use(createPinia())   // cài plugin Pinia
app.use(router)          // cài plugin Router
app.mount('#app')`),
        h3('Vue Devtools 🔧'),
        p('Cài extension <strong>Vue.js devtools</strong> cho trình duyệt để xem cây component, props/state realtime, Pinia stores, router, performance.'),
        callout('warn', 'Devtools chỉ hoạt động ở chế độ <strong>development</strong>. Bản production sẽ tắt để bảo mật & hiệu năng.'),
        callout('react', 'Tương đương: Vite ≈ Create React App / Next dev, Vue Devtools ≈ React DevTools, <code>main.js</code> ≈ <code>main.tsx</code> với <code>ReactDOM.createRoot</code>.'),
        h3('📌 Cheatsheet lệnh'),
        table(
          ['Lệnh', 'Tác dụng'],
          [
            ['<code>npm create vue@latest</code>', 'Tạo project mới'],
            ['<code>npm run dev</code>', 'Dev server + HMR'],
            ['<code>npm run build</code>', 'Build production'],
            ['<code>npm run preview</code>', 'Xem thử bản build']
          ]
        )
      ]
    }
  ]
}
