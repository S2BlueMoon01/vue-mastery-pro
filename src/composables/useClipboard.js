import { ref } from 'vue'

/**
 * Composable copy text vào clipboard, kèm trạng thái `copied` (tự reset sau 2s).
 * Dùng cho nút "Copy" trên mỗi code snippet.
 */
export function useClipboard(timeout = 2000) {
  const copied = ref(false)
  let timer = null

  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // Fallback cho môi trường không hỗ trợ Clipboard API
      const ta = document.createElement('textarea')
      ta.value = text
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    copied.value = true
    clearTimeout(timer)
    timer = setTimeout(() => (copied.value = false), timeout)
  }

  return { copied, copy }
}
