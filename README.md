# 🟢 Vue Mastery VN — Học Vue.js 3 từ Cơ Bản đến Pro

Một **course platform** dạy Vue.js 3 (tiếng Việt), xây bằng **dự án Vite thật** với cấu trúc folder chuẩn, tương tác cao, dark/light mode.

## ✨ Tính năng

- 🎨 **Dark / Light theme** (toggle ở topbar, lưu localStorage + theo OS).
- 📋 **Copy code** trên mọi snippet, syntax highlighting bằng PrismJS (self-host).
- 🎮 **Demo tương tác**: sửa code Vue ngay trong trang và Run live.
- 🧭 **Sidebar collapse**, thanh tiến độ, Next/Previous, đánh dấu hoàn thành.
- 🔎 **Search** full-text (phím `/`).
- 🎓 **Chứng chỉ** mở khoá khi hoàn thành 100% (in/lưu PDF).
- 🌍 Có chương **i18n (vue-i18n)** và **Form Validation (VeeValidate + Zod)**.

## 🚀 Chạy dự án

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # build production -> dist/
npm run preview   # xem thử bản build
```

> Yêu cầu Node 18+.

## 🗂️ Cấu trúc

```
src/
├─ assets/main.css         # Tailwind + theme tokens (light/dark) + Prism theme
├─ components/
│  ├─ layout/              # AppSidebar, AppTopbar, SearchBar
│  ├─ lesson/              # CodeBlock (copy), DemoRunner, Callout, LessonContent, LessonNav
│  ├─ ui/                  # ThemeToggle, ProgressBar
│  └─ CertificateModal.vue
├─ composables/            # useTheme, useClipboard, usePrism, useSearch
├─ stores/course.js        # Pinia store (tiến độ học)
├─ router/index.js         # Vue Router (/lesson/:id)
├─ data/
│  ├─ blocks.js            # DSL soạn nội dung
│  ├─ curriculum.js        # gom tất cả chương
│  └─ lessons/*.js         # nội dung từng chương
├─ views/                  # LessonView, NotFound
├─ utils/html.js
├─ App.vue                 # layout
└─ main.js                 # entry
```

## ➕ Thêm bài học mới

1. Thêm vào file `src/data/lessons/<chương>.js` một object `{ id, title, blocks: [...] }`.
2. Dùng các helper trong `data/blocks.js`: `h2, h3, p, ul, ol, code, callout, table, demo`.
3. Nếu tạo chương mới: tạo file mới rồi import vào `data/curriculum.js`.

## 🛠️ Tech stack

Vue 3 · Vite · Pinia · Vue Router · Tailwind CSS · PrismJS

---

Made with 🟢 by Vue Mastery VN
