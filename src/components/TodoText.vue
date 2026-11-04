<script setup>
import { computed } from 'vue'
// 글 안의 'TODO...' 부분은 귤색 형광으로 표시해 아직 채울 곳임을 보여줍니다.
const props = defineProps({ text: { type: String, default: '' }, tag: { type: String, default: 'p' } })
const parts = computed(() => {
  const i = props.text.indexOf('TODO')
  return i < 0 ? [props.text, ''] : [props.text.slice(0, i), props.text.slice(i)]
})
</script>

<template>
  <component :is="tag">{{ parts[0] }}<mark v-if="parts[1]" class="todo">{{ parts[1] }}</mark></component>
</template>
