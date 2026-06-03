import { ref } from 'vue'

// State module-level (singleton) — chia sẻ giữa mọi component gọi useTheme()
const theme = ref('dark')
const STORAGE_KEY = 'vm_pro_theme'

function apply(value) {
  const root = document.documentElement
  if (value === 'dark') root.classList.add('dark')
  else root.classList.remove('dark')
  root.style.colorScheme = value
}

/**
 * Composable quản lý Dark/Light theme.
 * - Lưu lựa chọn vào localStorage.
 * - Lần đầu: ưu tiên localStorage, sau đó tới prefers-color-scheme của hệ điều hành.
 */
export function useTheme() {
  function init() {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'light' || saved === 'dark') {
      theme.value = saved
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      theme.value = prefersDark ? 'dark' : 'light'
    }
    apply(theme.value)
  }

  function toggle() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
    apply(theme.value)
    localStorage.setItem(STORAGE_KEY, theme.value)
  }

  function set(value) {
    theme.value = value
    apply(value)
    localStorage.setItem(STORAGE_KEY, value)
  }

  return { theme, init, toggle, set }
}
