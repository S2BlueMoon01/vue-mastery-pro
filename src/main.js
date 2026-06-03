import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { useTheme } from './composables/useTheme'
import './assets/main.css'

// Khởi tạo theme (đọc localStorage / prefers-color-scheme) trước khi mount
useTheme().init()

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.mount('#app')
