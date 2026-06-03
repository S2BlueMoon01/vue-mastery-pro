/** Escape HTML để hiển thị code an toàn (chống XSS & vỡ markup). */
export function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

/** Bỏ toàn bộ thẻ HTML, dùng cho tìm kiếm full-text. */
export function stripHtml(h) {
  return String(h).replace(/<[^>]+>/g, ' ')
}

/** Định dạng tiền VND. */
export function formatVND(n) {
  return n.toLocaleString('vi-VN') + 'đ'
}
