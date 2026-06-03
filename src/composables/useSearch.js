import { ref, computed } from 'vue'
import { flatLessons } from '@/data/curriculum'
import { stripHtml } from '@/utils/html'

/**
 * Composable tìm kiếm bài học theo tiêu đề / chương / nội dung.
 */
export function useSearch() {
  const query = ref('')

  const results = computed(() => {
    const q = query.value.trim().toLowerCase()
    if (!q) return []
    return flatLessons
      .filter(
        (l) =>
          l.title.toLowerCase().includes(q) ||
          l.section.toLowerCase().includes(q) ||
          searchableText(l).includes(q)
      )
      .slice(0, 8)
  })

  function searchableText(lesson) {
    return (lesson.blocks || [])
      .map((b) => stripHtml(JSON.stringify(b)))
      .join(' ')
      .toLowerCase()
  }

  function clear() {
    query.value = ''
  }

  return { query, results, clear }
}
