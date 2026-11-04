<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { timeline } from '../data/content'
import { useReveal, reduceMotion } from '../composables/useReveal'
import TodoText from './TodoText.vue'

const root = ref(null)
const listEl = ref(null)
useReveal(root)

// 스크롤에 맞춰 세로선이 귤색으로 채워지고, 맨 끝에 👨🏻‍💻가 따라 내려옵니다.
const progress = ref(0)
function onScroll() {
  const el = listEl.value
  if (!el) return
  const r = el.getBoundingClientRect()
  const start = window.innerHeight * 0.7
  progress.value = Math.min(1, Math.max(0, (start - r.top) / r.height))
}
onMounted(() => {
  if (reduceMotion()) { progress.value = 1; return }
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <section id="timeline" ref="root" class="section band">
    <div class="container">
      <div class="section-head" data-reveal>
        <span class="head-emoji" aria-hidden="true">🗺️</span>
        <h2>성장 과정</h2>
        <p>제가 지금까지 성장한 과정은...</p>
      </div>

      <ol ref="listEl" class="list">
        <span class="track" aria-hidden="true">
          <span class="fill" :style="{ transform: `scaleY(${progress})` }"></span>
          <span class="runner" :style="{ top: progress * 100 + '%' }">👨🏻‍💻</span>
        </span>
        <li v-for="(t, i) in timeline" :key="i" data-reveal>
          <span class="badge" aria-hidden="true">{{ t.emoji }}</span>
          <div class="item card">
            <TodoText tag="span" :text="t.year" class="year" />
            <strong>{{ t.title }}</strong>
            <TodoText v-if="t.desc" :text="t.desc" class="desc" />
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.band { background: linear-gradient(180deg, var(--bg), var(--surface-3) 40%, var(--bg)); }
.list { list-style: none; margin: 0 auto; padding: 0 0 0 72px; max-width: 760px; position: relative; display: grid; gap: var(--space-4); }
.track { position: absolute; left: 27px; top: 0; bottom: 0; width: 4px; border-radius: 4px; background: var(--line); }
.fill { position: absolute; inset: 0; border-radius: 4px; background: var(--accent); transform-origin: top; }
.runner { position: absolute; left: 50%; translate: -50% -50%; font-size: 26px; transition: top 0.1s linear; }
li { position: relative; }
.badge {
  position: absolute; left: -72px; top: 14px; width: 56px; height: 56px; border-radius: 50%;
  display: grid; place-items: center; font-size: 26px; background: var(--surface); box-shadow: var(--shadow);
  transition: transform 0.4s var(--spring);
}
li:hover .badge { transform: scale(1.15) rotate(-10deg); }
.js li[data-reveal].is-in .badge { animation: pop 0.6s var(--spring) both; }
.item { padding: var(--space-4) var(--space-5); display: grid; gap: 2px; transition: transform 0.3s var(--spring); }
li:hover .item { transform: translateX(6px); }
.year { font-size: 14px; font-weight: 700; color: var(--accent-strong); }
strong { font-size: 17px; }
.desc { color: var(--text-2); font-size: 15px; }
@media (max-width: 480px) {
  .list { padding-left: 56px; }
  .track { left: 21px; }
  .badge { left: -56px; width: 44px; height: 44px; font-size: 20px; }
}
</style>
