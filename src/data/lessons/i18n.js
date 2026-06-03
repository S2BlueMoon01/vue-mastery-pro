import { ref, computed } from 'vue'
import { h2, h3, p, ul, code, callout, table, demo } from '../blocks'

export default {
  section: '8. i18n (Đa ngôn ngữ)',
  lessons: [
    {
      id: 'i18n-intro',
      title: 'Internationalization với vue-i18n',
      blocks: [
        h2('Đa ngôn ngữ (i18n) với vue-i18n'),
        p('<strong>vue-i18n</strong> là thư viện chuẩn để quốc tế hoá ứng dụng Vue: dịch chuỗi, số nhiều (pluralization), định dạng số/tiền tệ/ngày tháng theo từng locale.'),
        h3('Cài đặt & cấu hình'),
        code('bash', 'npm install vue-i18n@9'),
        code('javascript', `
// i18n/index.js
import { createI18n } from 'vue-i18n'

const messages = {
  vi: {
    hello: 'Xin chào',
    greeting: 'Chào {name}!',
    cart: { items: 'Bạn có {count} sản phẩm' }
  },
  en: {
    hello: 'Hello',
    greeting: 'Hi {name}!',
    cart: { items: 'You have {count} items' }
  }
}

export default createI18n({
  legacy: false,            // BẮT BUỘC để dùng Composition API
  locale: 'vi',             // ngôn ngữ mặc định
  fallbackLocale: 'en',     // dùng khi thiếu key
  messages
})`),
        code('javascript', `
// main.js
import i18n from './i18n'
app.use(i18n)`),
        h3('Sử dụng trong component'),
        code('vue', `
<script setup>
import { useI18n } from 'vue-i18n'
const { t, locale } = useI18n()

function switchLang() {
  locale.value = locale.value === 'vi' ? 'en' : 'vi'
}
<\/script>

<template>
  <p>{{ t('hello') }}</p>
  <p>{{ t('greeting', { name: 'An' }) }}</p>   <!-- interpolation -->
  <p>{{ t('cart.items', { count: 3 }) }}</p>   <!-- key lồng nhau -->
  <button @click="switchLang">{{ locale }}</button>
</template>`),
        h3('Pluralization (số nhiều)'),
        code('javascript', `
const messages = {
  en: {
    // các dạng cách nhau bằng |  →  0 | 1 | nhiều
    apples: 'no apples | one apple | {count} apples'
  }
}
// t('apples', 0) -> "no apples"
// t('apples', 1) -> "one apple"
// t('apples', 5) -> "5 apples"`),
        h3('Định dạng số, tiền tệ, ngày tháng'),
        code('javascript', `
const i18n = createI18n({
  numberFormats: {
    vi: { currency: { style: 'currency', currency: 'VND' } },
    en: { currency: { style: 'currency', currency: 'USD' } }
  },
  datetimeFormats: {
    vi: { short: { year: 'numeric', month: '2-digit', day: '2-digit' } }
  }
})
// Template:
// {{ n(1990000, 'currency') }}   ->  1.990.000 ₫
// {{ d(new Date(), 'short') }}   ->  01/06/2026`),
        h3('Lazy load locale (tối ưu bundle)'),
        code('javascript', `
// Chỉ tải file ngôn ngữ khi người dùng chọn
async function loadLocale(locale) {
  const msgs = await import(\`./locales/\${locale}.json\`)
  i18n.global.setLocaleMessage(locale, msgs.default)
  i18n.global.locale.value = locale
}`),
        callout('react', 'vue-i18n ≈ <strong>react-i18next</strong>. <code>t()</code> giống nhau; <code>useI18n()</code> ≈ <code>useTranslation()</code>. Khác biệt: <code>locale</code> trong vue-i18n là một <code>ref</code> reactive nên đổi ngôn ngữ là toàn app tự re-render, không cần provider phức tạp.'),
        callout('pro', 'Tách messages ra file JSON theo namespace (<code>auth.json</code>, <code>product.json</code>) + lazy load để bundle nhỏ. Dùng plugin <code>@intlify/unplugin-vue-i18n</code> để import block <code>&lt;i18n&gt;</code> ngay trong SFC.'),
        h3('🎮 Demo: Chuyển đổi ngôn ngữ (mô phỏng useI18n)'),
        p('Demo dùng một <code>t()</code> tự viết để minh hoạ cơ chế — bản thật chỉ cần import từ <code>vue-i18n</code>.'),
        demo({
          title: 'Live language switch',
          template: `
            <div class="space-y-3">
              <div class="flex gap-2">
                <button v-for="l in ['vi','en','ja']" :key="l" @click="locale=l"
                  :class="['px-3 py-1 rounded text-sm', locale===l?'bg-brand-500 text-white':'bg-slate-500/15']">
                  {{ flags[l] }} {{ l.toUpperCase() }}
                </button>
              </div>
              <div class="bg-slate-500/10 rounded-lg p-4 space-y-1.5 text-sm">
                <p class="text-lg font-semibold">{{ t('hello') }} 👋</p>
                <p>{{ t('greeting', { name: 'An' }) }}</p>
                <p>{{ t('items', { count }) }}</p>
                <p class="text-brand-500">{{ price.toLocaleString(numLocale[locale], { style:'currency', currency: currencies[locale] }) }}</p>
              </div>
              <input type="range" min="0" max="10" v-model.number="count" class="w-full">
              <p class="text-xs opacity-50">Kéo để đổi số lượng — chú ý chuỗi tự đổi theo ngôn ngữ.</p>
            </div>`,
          setup: () => {
            const locale = ref('vi')
            const count = ref(3)
            const price = ref(199000)
            const flags = { vi: '🇻🇳', en: '🇬🇧', ja: '🇯🇵' }
            const numLocale = { vi: 'vi-VN', en: 'en-US', ja: 'ja-JP' }
            const currencies = { vi: 'VND', en: 'USD', ja: 'JPY' }
            const dict = {
              vi: { hello: 'Xin chào', greeting: 'Chào {name}!', items: 'Bạn có {count} sản phẩm' },
              en: { hello: 'Hello', greeting: 'Hi {name}!', items: 'You have {count} item(s)' },
              ja: { hello: 'こんにちは', greeting: '{name}さん、こんにちは！', items: '{count}個の商品があります' }
            }
            const t = (key, params = {}) =>
              (dict[locale.value][key] || key).replace(/\{(\w+)\}/g, (_, k) => params[k] ?? '')
            return { locale, count, price, flags, numLocale, currencies, t }
          }
        }),
        h3('📝 Bài tập'),
        ul(
          'Thêm ngôn ngữ thứ 4 (vd: 🇫🇷 fr) vào demo.',
          'Tự viết composable <code>useLocale()</code> lưu locale vào localStorage và đọc lại khi load.'
        ),
        h3('🕳️ Common Pitfalls'),
        ul(
          'Quên <code>legacy: false</code> → không dùng được <code>useI18n()</code> kiểu Composition.',
          'Hardcode chuỗi trong template thay vì dùng <code>t()</code> → khó dịch về sau.',
          'Không set <code>fallbackLocale</code> → thiếu key sẽ hiện thẳng key thô.'
        ),
        h3('📌 Cheatsheet'),
        table(
          ['Hàm', 'Tác dụng'],
          [
            ['<code>t(key, params)</code>', 'Dịch chuỗi + interpolation'],
            ['<code>t(key, count)</code>', 'Pluralization'],
            ['<code>n(value, format)</code>', 'Định dạng số / tiền tệ'],
            ['<code>d(date, format)</code>', 'Định dạng ngày tháng'],
            ['<code>locale.value = "en"</code>', 'Đổi ngôn ngữ toàn app']
          ]
        )
      ]
    }
  ]
}
