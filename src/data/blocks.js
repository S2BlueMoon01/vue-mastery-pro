/**
 * DSL nhỏ gọn để soạn nội dung bài học dưới dạng các "block".
 * LessonContent.vue sẽ render từng block bằng component tương ứng.
 *
 * Các loại block: h2/h3/h4, p, ul/ol, code, callout, table, demo.
 */
export const h2 = (text) => ({ t: 'h2', text })
export const h3 = (text) => ({ t: 'h3', text })
export const h4 = (text) => ({ t: 'h4', text })
export const p = (html) => ({ t: 'p', html })
export const ul = (...items) => ({ t: 'ul', items })
export const ol = (...items) => ({ t: 'ol', items })
export const code = (lang, src) => ({ t: 'code', lang, code: src.trim() })
export const callout = (kind, html) => ({ t: 'callout', kind, html })
export const table = (head, rows) => ({ t: 'table', head, rows })
export const demo = (config) => ({ t: 'demo', demo: config })
