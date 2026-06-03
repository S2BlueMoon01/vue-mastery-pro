import { h2, h3, p, ul, code, callout, table } from '../blocks'

export default {
  section: '7. Routing (Vue Router)',
  lessons: [
    {
      id: 'router-core',
      title: 'Vue Router toàn tập',
      blocks: [
        h2('Vue Router — điều hướng SPA'),
        p('Chính khoá học này dùng Vue Router (xem <code>src/router/index.js</code>): mỗi bài học là một route <code>/lesson/:id</code>.'),
        h3('Cài đặt cơ bản'),
        code('javascript', `
// router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/about', component: () => import('@/views/About.vue') }, // lazy load
  { path: '/user/:id', name: 'user', component: User, props: true }, // dynamic
  {
    path: '/settings', component: Settings,
    children: [                                  // nested
      { path: 'profile', component: Profile },   // /settings/profile
      { path: 'security', component: Security }
    ]
  },
  { path: '/:pathMatch(.*)*', component: NotFound } // 404
]

export default createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() { return { top: 0 } }
})`),
        h3('Hiển thị & điều hướng'),
        code('html', `
<router-link to="/about">Về chúng tôi</router-link>
<router-link :to="{ name: 'user', params: { id: 42 } }">User 42</router-link>
<router-view />   <!-- nơi route component được render -->`),
        code('javascript', `
import { useRouter, useRoute } from 'vue-router'
const router = useRouter()   // điều hướng
const route = useRoute()     // đọc route hiện tại

router.push('/about')
router.push({ name: 'user', params: { id: 1 }, query: { tab: 'a' } })
router.replace('/login')     // không thêm vào history
router.back()
console.log(route.params.id, route.query.tab)`),
        h3('Navigation Guards — bảo vệ route'),
        code('javascript', `
// Global: chạy trước MỌI điều hướng — lý tưởng cho auth
router.beforeEach((to, from) => {
  const auth = useAuthStore()
  if (to.meta.requiresAuth && !auth.isLoggedIn) return { name: 'login' }
})

// Per-route:
{ path: '/admin', component: Admin, meta: { requiresAuth: true } }

// In-component:
import { onBeforeRouteLeave } from 'vue-router'
onBeforeRouteLeave(() => {
  if (hasUnsavedChanges) return confirm('Rời trang? Dữ liệu chưa lưu sẽ mất.')
})`),
        callout('react', 'Vue Router ≈ React Router. <code>router-link</code> ≈ <code>&lt;Link&gt;</code>, <code>router-view</code> ≈ <code>&lt;Outlet&gt;</code>, <code>beforeEach</code> ≈ loader/guard. Vue Router là <strong>chính thức</strong>.'),
        callout('pitfall', 'Khi dùng <code>/user/:id</code>, chuyển từ <code>/user/1</code> sang <code>/user/2</code> <strong>không</strong> tạo lại component. Phải <code>watch(() => route.params.id)</code> để fetch lại data!'),
        h3('📌 Cheatsheet'),
        table(
          ['Nhu cầu', 'Cách làm'],
          [
            ['Link tĩnh', '<code>&lt;router-link to="/x"&gt;</code>'],
            ['Điều hướng bằng code', '<code>router.push()</code>'],
            ['Đọc params/query', '<code>useRoute()</code>'],
            ['Bảo vệ trang', '<code>beforeEach</code> + <code>meta.requiresAuth</code>'],
            ['Lazy load', '<code>component: () => import(...)</code>']
          ]
        )
      ]
    }
  ]
}
