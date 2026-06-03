import { createRouter, createWebHashHistory } from 'vue-router'
import { flatLessons } from '@/data/curriculum'

// Lazy load views (code-splitting)
const LessonView = () => import('@/views/LessonView.vue')
const NotFound = () => import('@/views/NotFound.vue')

const routes = [
  { path: '/', redirect: `/lesson/${flatLessons[0].id}` },
  {
    path: '/lesson/:id',
    name: 'lesson',
    component: LessonView,
    props: true
  },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFound }
]

const router = createRouter({
  // Dùng hash history để mở trực tiếp file build (dist) không cần cấu hình server rewrite.
  // Dự án production có server riêng nên đổi sang createWebHistory().
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
