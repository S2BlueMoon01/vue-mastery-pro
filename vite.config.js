import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      // Alias '@' -> '/src' cho import sạch sẽ
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      // Dùng full build (runtime + compiler) để DemoRunner biên dịch template động lúc chạy.
      // Nếu app của bạn KHÔNG cần compile template runtime, hãy bỏ dòng này để bundle nhỏ hơn.
      vue: 'vue/dist/vue.esm-bundler.js'
    }
  },
  define: {
    __VUE_OPTIONS_API__: true,
    __VUE_PROD_DEVTOOLS__: false,
    __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: false
  }
})
