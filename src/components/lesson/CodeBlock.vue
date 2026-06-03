<script setup>
import { computed } from 'vue'
import { usePrism } from '@/composables/usePrism'
import { useClipboard } from '@/composables/useClipboard'

const props = defineProps({
  code: { type: String, required: true },
  lang: { type: String, default: 'markup' }
})

const { highlight } = usePrism()
const { copied, copy } = useClipboard()

// HTML đã được Prism tô màu (an toàn vì code đã escape bên trong Prism)
const highlighted = computed(() => highlight(props.code, props.lang))

// Vài alias cho nhãn ngôn ngữ hiển thị đẹp hơn
const label = computed(() => ({ markup: 'html', js: 'javascript' }[props.lang] || props.lang))
</script>

<template>
  <div class="code-wrap group">
    <span class="code-lang">{{ label }}</span>
    <button
      class="copy-btn"
      :class="{ copied }"
      @click="copy(code)"
      :aria-label="copied ? 'Đã copy' : 'Copy code'"
    >
      {{ copied ? '✓ Đã copy' : 'Copy' }}
    </button>
    <pre :class="`language-${lang}`"><code :class="`language-${lang}`" v-html="highlighted"></code></pre>
  </div>
</template>
