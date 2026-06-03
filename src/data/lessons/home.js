import { h2, h3, p, ol } from '../blocks'

export default {
  section: '🏠 Bắt đầu',
  lessons: [
    {
      id: 'home',
      title: 'Chào mừng',
      blocks: [
        h2('Chào mừng đến với Vue Mastery VN 🟢'),
        p('Đây là khoá học Vue.js 3 <strong>tiếng Việt đầy đủ nhất</strong> — đi từ những khái niệm cơ bản nhất đến các kỹ thuật pro mà senior developer dùng hằng ngày. Toàn bộ được xây bằng một <strong>dự án Vite thật</strong> (chia folder chuẩn: components, composables, stores, router, data).'),
        p('Mỗi bài học gồm 6 phần: <strong>📖 Lý thuyết → ⚛️ So sánh React → 💻 Code ví dụ → 🎮 Demo tương tác → 📝 Bài tập → ✅ Best Practices</strong>, kèm bảng tóm tắt / cheatsheet / common pitfalls.'),
        p('👉 Dùng <strong>sidebar bên trái</strong> để di chuyển, <strong>nút Next/Previous</strong>, hoặc <strong>thanh tìm kiếm</strong> (phím <code>/</code>). Mỗi snippet đều có nút <strong>Copy</strong>, và bạn có thể đổi <strong>Dark/Light theme</strong> ở góc trên phải.'),
        h3('Lộ trình tổng quan'),
        ol(
          '<strong>Introduction</strong> — Vue là gì, Options vs Composition API.',
          '<strong>Getting Started</strong> — Vite, cấu trúc project, Devtools.',
          '<strong>Fundamentals</strong> — Template, Directives, Reactivity, Props/Events, Slots, Lifecycle.',
          '<strong>Components Deep Dive</strong> — Giao tiếp, Dynamic/Async, KeepAlive/Teleport/Suspense.',
          '<strong>Composition API</strong> — ref/reactive, watch, composables.',
          '<strong>State Management</strong> — Pinia toàn tập.',
          '<strong>Routing</strong> — Vue Router toàn tập.',
          '<strong>i18n</strong> — Đa ngôn ngữ với vue-i18n. (MỚI)',
          '<strong>Form Validation</strong> — VeeValidate + Zod. (MỚI)',
          '<strong>Advanced</strong> — Directives, Plugins, Render Functions, Transition, Testing, Performance, SSR, TypeScript.',
          '<strong>Best Practices & Architecture</strong>.',
          '<strong>Mini Projects</strong> — Todo, E-commerce, Dashboard.'
        )
      ]
    }
  ]
}
