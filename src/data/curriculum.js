/**
 * Tổng hợp toàn bộ chương trình học.
 * Mỗi module trong ./lessons export một "section" gồm { section, lessons }.
 * Thêm chương mới = tạo file lessons/xxx.js rồi import vào mảng SECTIONS bên dưới.
 */
import home from './lessons/home'
import introduction from './lessons/introduction'
import gettingStarted from './lessons/getting-started'
import fundamentals from './lessons/fundamentals'
import components from './lessons/components'
import composition from './lessons/composition'
import state from './lessons/state'
import routing from './lessons/routing'
import i18n from './lessons/i18n'
import forms from './lessons/forms'
import advanced from './lessons/advanced'
import bestPractices from './lessons/best-practices'
import projects from './lessons/projects'

export const CURRICULUM = [
  home,
  introduction,
  gettingStarted,
  fundamentals,
  components,
  composition,
  state,
  routing,
  i18n,
  forms,
  advanced,
  bestPractices,
  projects
]

// Danh sách phẳng để điều hướng Next/Prev, tính tiến độ, tìm kiếm.
export const flatLessons = CURRICULUM.flatMap((sec) =>
  sec.lessons.map((l) => ({ ...l, section: sec.section }))
)
