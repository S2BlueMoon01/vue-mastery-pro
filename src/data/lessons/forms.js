import { reactive, computed, ref } from 'vue'
import { h2, h3, p, ul, code, callout, table, demo } from '../blocks'

export default {
  section: '9. Form Validation',
  lessons: [
    {
      id: 'forms-veevalidate-zod',
      title: 'Form Validation: VeeValidate + Zod',
      blocks: [
        h2('Form Validation với VeeValidate + Zod'),
        p('Validate form thủ công rất dễ rối. <strong>VeeValidate</strong> lo trạng thái field/form (giá trị, lỗi, touched, submitting); <strong>Zod</strong> định nghĩa schema kiểu dữ liệu + quy tắc validate, đồng thời suy ra luôn TypeScript type. Kết hợp 2 cái = chuẩn công nghiệp.'),
        h3('Cài đặt'),
        code('bash', 'npm install vee-validate zod @vee-validate/zod'),
        h3('Zod — định nghĩa schema'),
        code('javascript', `
import { z } from 'zod'

const schema = z.object({
  email: z.string().min(1, 'Bắt buộc').email('Email không hợp lệ'),
  password: z.string().min(6, 'Tối thiểu 6 ký tự'),
  age: z.number({ invalid_type_error: 'Phải là số' }).min(18, 'Phải từ 18 tuổi'),
  confirm: z.string()
}).refine((d) => d.password === d.confirm, {
  message: 'Mật khẩu không khớp',
  path: ['confirm']   // gắn lỗi vào field confirm
})

// Bonus: Zod suy ra type tự động
// type FormData = z.infer<typeof schema>`),
        h3('VeeValidate — cách 1: Component (<Form> / <Field>)'),
        code('vue', `
<script setup>
import { Form, Field, ErrorMessage } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { z } from 'zod'

const schema = toTypedSchema(z.object({
  email: z.string().email('Email không hợp lệ'),
  password: z.string().min(6, 'Tối thiểu 6 ký tự')
}))

function onSubmit(values) {
  console.log('Hợp lệ!', values)   // chỉ chạy khi PASS toàn bộ
}
<\/script>

<template>
  <Form :validation-schema="schema" @submit="onSubmit">
    <Field name="email" type="email" />
    <ErrorMessage name="email" class="text-red-500 text-xs" />

    <Field name="password" type="password" />
    <ErrorMessage name="password" />

    <button>Đăng ký</button>
  </Form>
</template>`),
        h3('VeeValidate — cách 2: Composition (useForm / useField)'),
        code('vue', `
<script setup>
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { z } from 'zod'

const { defineField, errors, handleSubmit, meta } = useForm({
  validationSchema: toTypedSchema(z.object({
    email: z.string().email('Email không hợp lệ'),
    password: z.string().min(6, 'Tối thiểu 6 ký tự')
  }))
})

const [email, emailAttrs] = defineField('email')
const [password, passwordAttrs] = defineField('password')

const onSubmit = handleSubmit((values) => {
  console.log('Submit:', values)
})
<\/script>

<template>
  <form @submit="onSubmit">
    <input v-model="email" v-bind="emailAttrs" />
    <span class="text-red-500">{{ errors.email }}</span>

    <input v-model="password" v-bind="passwordAttrs" type="password" />
    <span class="text-red-500">{{ errors.password }}</span>

    <button :disabled="!meta.valid">Gửi</button>
  </form>
</template>`),
        callout('react', 'Bộ đôi VeeValidate + Zod ≈ <strong>React Hook Form + Zod</strong> (qua <code>zodResolver</code>). <code>useForm</code> ≈ <code>useForm</code> của RHF; <code>handleSubmit</code> giống hệt; schema Zod dùng được ở cả hai hệ sinh thái — cùng một file <code>schema.ts</code> có thể chia sẻ giữa Vue & React, thậm chí validate ở backend.'),
        callout('pro', 'Đặt schema Zod ở <code>src/schemas/</code> và tái dùng cho cả form (frontend) lẫn validate API request (backend Node). "Một nguồn sự thật" cho mọi quy tắc dữ liệu.'),
        h3('🎮 Demo: Form đăng ký validate realtime'),
        p('Demo dùng Zod-style rule tự viết để minh hoạ; bản thật chỉ cần import schema Zod + VeeValidate như trên.'),
        demo({
          title: 'Form Validation',
          template: `
            <form @submit.prevent="submit" class="space-y-3 max-w-sm">
              <div>
                <input v-model.trim="form.email" @blur="touch('email')" placeholder="Email"
                  :class="['w-full px-3 py-2 rounded border text-sm bg-slate-500/10', err('email') ? 'border-red-500':'border-slate-500/30']">
                <p v-if="err('email')" class="text-red-500 text-xs mt-1">{{ err('email') }}</p>
              </div>
              <div>
                <input v-model="form.password" @blur="touch('password')" type="password" placeholder="Mật khẩu"
                  :class="['w-full px-3 py-2 rounded border text-sm bg-slate-500/10', err('password') ? 'border-red-500':'border-slate-500/30']">
                <p v-if="err('password')" class="text-red-500 text-xs mt-1">{{ err('password') }}</p>
              </div>
              <div>
                <input v-model="form.confirm" @blur="touch('confirm')" type="password" placeholder="Nhập lại mật khẩu"
                  :class="['w-full px-3 py-2 rounded border text-sm bg-slate-500/10', err('confirm') ? 'border-red-500':'border-slate-500/30']">
                <p v-if="err('confirm')" class="text-red-500 text-xs mt-1">{{ err('confirm') }}</p>
              </div>
              <button :disabled="!isValid" :class="['w-full py-2 rounded text-sm font-semibold', isValid ? 'bg-brand-500 text-white':'bg-slate-500/20 opacity-50 cursor-not-allowed']">
                {{ submitted ? '✓ Đăng ký thành công!' : 'Đăng ký' }}
              </button>
              <p class="text-xs opacity-50">Form chỉ submit được khi mọi field hợp lệ.</p>
            </form>`,
          setup: () => {
            const form = reactive({ email: '', password: '', confirm: '' })
            const touched = reactive({})
            const submitted = ref(false)
            // "Schema" rút gọn theo phong cách Zod
            const rules = {
              email: (v) => (!v ? 'Bắt buộc' : !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v) ? 'Email không hợp lệ' : ''),
              password: (v) => (v.length < 6 ? 'Tối thiểu 6 ký tự' : ''),
              confirm: (v) => (v !== form.password ? 'Mật khẩu không khớp' : '')
            }
            const errors = computed(() => {
              const e = {}
              for (const k in rules) { const msg = rules[k](form[k]); if (msg) e[k] = msg }
              return e
            })
            const isValid = computed(() => Object.keys(errors.value).length === 0)
            const err = (k) => (touched[k] ? errors.value[k] : '')
            const touch = (k) => (touched[k] = true)
            const submit = () => {
              Object.keys(rules).forEach((k) => (touched[k] = true))
              if (isValid.value) submitted.value = true
            }
            return { form, touched, submitted, errors, isValid, err, touch, submit }
          }
        }),
        h3('📝 Bài tập'),
        ul(
          'Thêm field <code>age</code> với rule <code>z.number().min(18)</code>.',
          'Thêm checkbox "Đồng ý điều khoản" bắt buộc tick (<code>z.literal(true)</code>).',
          'Hiển thị spinner khi <code>meta.submitting</code> = true (giả lập gọi API 1s).'
        ),
        h3('🕳️ Common Pitfalls'),
        ul(
          'Quên bọc schema bằng <code>toTypedSchema()</code> khi nối Zod với VeeValidate.',
          'Validate chỉ phía client → luôn validate lại ở server (client dễ bị bypass).',
          'Hiện lỗi ngay khi chưa nhập → nên chờ <code>blur</code> / submit (UX tốt hơn).',
          'Dùng <code>refine</code> cho ràng buộc chéo (password vs confirm), nhớ gắn <code>path</code>.'
        ),
        h3('📌 Cheatsheet'),
        table(
          ['Thứ', 'Vai trò'],
          [
            ['<code>z.object({...})</code>', 'Định nghĩa schema + rule + type'],
            ['<code>toTypedSchema(zod)</code>', 'Cầu nối Zod → VeeValidate'],
            ['<code>useForm()</code>', 'Quản lý state form'],
            ['<code>defineField()</code>', 'Bind v-model + attrs cho input'],
            ['<code>handleSubmit()</code>', 'Chỉ chạy callback khi hợp lệ'],
            ['<code>errors / meta</code>', 'Lỗi & trạng thái (valid, dirty, touched)']
          ]
        )
      ]
    }
  ]
}
