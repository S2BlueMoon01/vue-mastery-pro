import { h2, h3, p, ul, code, callout, table } from '../blocks'

export default {
  section: '11. Best Practices',
  lessons: [
    {
      id: 'bp-arch',
      title: 'Kiến trúc & Best Practices',
      blocks: [
        h2('Kiến trúc dự án lớn'),
        h3('Cấu trúc thư mục (feature-based)'),
        code('text', `
src/
├─ components/        # UI dùng chung (base/, common/)
├─ features/          # tổ chức THEO TÍNH NĂNG (app lớn)
│  ├─ auth/
│  │  ├─ components/  ├─ composables/  ├─ stores/  └─ api/
│  └─ products/
├─ composables/       # composable dùng chung
├─ stores/            # Pinia store toàn cục
├─ router/  services/  utils/  types/  layouts/`),
        h3('Component Design Patterns'),
        ul(
          '<strong>Container / Presentational</strong>: tách component "thông minh" (logic) khỏi "ngu" (chỉ hiển thị).',
          '<strong>Base components</strong>: <code>BaseButton</code>, <code>BaseInput</code> chuẩn hoá UI.',
          '<strong>Renderless / Scoped-slot</strong>: tách logic khỏi UI tối đa.',
          '<strong>Composables</strong>: tách logic tái dùng ra khỏi component.',
          'Component nhỏ, một trách nhiệm (Single Responsibility).'
        ),
        h3('Error Handling'),
        code('javascript', `
// Global handler (main.js)
app.config.errorHandler = (err, instance, info) => {
  console.error(err, info)
  reportToSentry(err)
}
// Component-level (error boundary)
onErrorCaptured((err) => { hasError.value = true; return false })
// Async: luôn try/catch trong action/composable
try { await api.save() } catch (e) { toast.error(e.message) }`),
        h3('Bảo mật (Security)'),
        ul(
          '<strong>XSS:</strong> tránh <code>v-html</code> với dữ liệu người dùng. Buộc phải thì sanitize (DOMPurify).',
          'Không nhúng secret/API key vào client bundle.',
          'Validate dữ liệu cả client lẫn server (Zod dùng được cả 2 phía).',
          'Dùng HTTPS, CSP header, httpOnly cookie cho token.'
        ),
        h3('Accessibility (a11y)'),
        ul(
          'Dùng đúng thẻ semantic (<code>button</code>, <code>nav</code>, <code>main</code>).',
          '<code>alt</code> cho ảnh, <code>label</code> cho input, <code>aria-*</code> khi cần.',
          'Hỗ trợ bàn phím (focus, Enter/Esc), quản lý focus trong modal.',
          'Tương phản màu đủ chuẩn WCAG.'
        ),
        h3('Code splitting & Lazy loading'),
        ul(
          'Lazy load route: <code>component: () => import("./View.vue")</code>.',
          'Lazy component nặng: <code>defineAsyncComponent</code>.',
          'Tách vendor chunk, dynamic import cho thư viện lớn (chart, editor).'
        ),
        h2('Deployment'),
        table(
          ['Nền tảng', 'Cách deploy'],
          [
            ['<strong>Vercel</strong>', 'Connect repo → auto build → deploy. Tốt cho Nuxt.'],
            ['<strong>Netlify</strong>', 'Build <code>npm run build</code>, publish <code>dist</code>. Thêm <code>_redirects</code> cho SPA.'],
            ['<strong>Firebase Hosting</strong>', '<code>firebase init hosting</code> → <code>firebase deploy</code>.'],
            ['<strong>GitHub Pages</strong>', 'Set <code>base</code> trong vite.config, deploy <code>dist</code>.']
          ]
        ),
        callout('pitfall', 'SPA dùng <code>createWebHistory</code> cần server "rewrite mọi route về index.html", nếu không sẽ 404 khi refresh trang con. Netlify: thêm <code>_redirects</code>: <code>/* /index.html 200</code>. (Dự án này dùng hash history nên không gặp vấn đề đó.)'),
        h3('📌 Checklist trước khi production'),
        ul(
          '✅ Build không lỗi/warning, <code>vue-tsc</code> pass.',
          '✅ Lazy load route & component nặng.',
          '✅ Error handler global + Sentry.',
          '✅ SEO meta, Lighthouse > 90.',
          '✅ Loại bỏ <code>console.log</code>, secret.',
          '✅ Test coverage cho logic quan trọng.'
        )
      ]
    }
  ]
}
