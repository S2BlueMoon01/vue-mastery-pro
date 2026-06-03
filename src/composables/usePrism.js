import Prism from 'prismjs'
// Nạp các ngôn ngữ cần dùng (thứ tự quan trọng: markup & js trước jsx/tsx)
import 'prismjs/components/prism-markup'
import 'prismjs/components/prism-clike'
import 'prismjs/components/prism-javascript'
import 'prismjs/components/prism-typescript'
import 'prismjs/components/prism-jsx'
import 'prismjs/components/prism-tsx'
import 'prismjs/components/prism-bash'
import 'prismjs/components/prism-css'
import 'prismjs/components/prism-json'

/**
 * Composable bọc PrismJS để highlight code.
 * `highlight(code, lang)` trả về HTML đã tô màu.
 */
export function usePrism() {
  function highlight(code, lang = 'markup') {
    const grammar = Prism.languages[lang] || Prism.languages.markup
    return Prism.highlight(code, grammar, lang)
  }
  return { highlight, Prism }
}
