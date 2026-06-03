<script setup>
import CodeBlock from './CodeBlock.vue'
import Callout from './Callout.vue'
import DemoRunner from './DemoRunner.vue'

defineProps({
  blocks: { type: Array, required: true }
})
</script>

<template>
  <div class="prose-vue">
    <template v-for="(b, i) in blocks" :key="i">
      <!-- Headings -->
      <h2 v-if="b.t === 'h2'">{{ b.text }}</h2>
      <h3 v-else-if="b.t === 'h3'">{{ b.text }}</h3>
      <h4 v-else-if="b.t === 'h4'">{{ b.text }}</h4>

      <!-- Paragraph -->
      <p v-else-if="b.t === 'p'" v-html="b.html"></p>

      <!-- Lists -->
      <ul v-else-if="b.t === 'ul'">
        <li v-for="(it, j) in b.items" :key="j" v-html="it"></li>
      </ul>
      <ol v-else-if="b.t === 'ol'">
        <li v-for="(it, j) in b.items" :key="j" v-html="it"></li>
      </ol>

      <!-- Table -->
      <table v-else-if="b.t === 'table'">
        <thead>
          <tr><th v-for="(hcell, j) in b.head" :key="j" v-html="hcell"></th></tr>
        </thead>
        <tbody>
          <tr v-for="(row, r) in b.rows" :key="r">
            <td v-for="(cell, c) in row" :key="c" v-html="cell"></td>
          </tr>
        </tbody>
      </table>

      <!-- Code block (có nút copy) -->
      <CodeBlock v-else-if="b.t === 'code'" :code="b.code" :lang="b.lang" />

      <!-- Callout -->
      <Callout v-else-if="b.t === 'callout'" :kind="b.kind">
        <span v-html="b.html"></span>
      </Callout>

      <!-- Demo tương tác -->
      <DemoRunner
        v-else-if="b.t === 'demo'"
        :template="b.demo.template"
        :setup="b.demo.setup"
        :title="b.demo.title"
      />
    </template>
  </div>
</template>
