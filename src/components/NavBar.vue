<script setup>
import { ref, watch, onMounted, onBeforeUnmount } from 'vue'
import { profile } from '../data/content'
import { burst, reduceMotion } from '../composables/useReveal'

const items = [
  { id: 'story', label: '이야기' },
  { id: 'work', label: '작업' },
  { id: 'timeline', label: '걸어온 길' },
  { id: 'record', label: '기록' },
]
// 맨 위에선 천장에 붙어 있고(docked), 내리면 숨고(hidden), 올리면 떠서 내려옵니다(floating).
// 떠 있다가 맨 위에 닿으면 뽀잉 튀면서 다시 붙습니다.
const state = ref('docked')
const boing = ref(false)
let lastY = 0
let raf = 0
function update() {
  raf = 0
  const y = window.scrollY
  const dy = y - lastY
  if (y <= 8) {
    if (state.value === 'floating' && !reduceMotion()) {
      boing.value = false
      requestAnimationFrame(() => (boing.value = true))
    }
    state.value = 'docked'
  } else if (Math.abs(dy) < 6) {
    return // 손떨림 정도의 작은 스크롤은 쌓아 두었다가 판단합니다.
  } else if (dy > 0 && y > 120) {
    state.value = 'hidden'
  } else if (dy < 0) {
    state.value = 'floating'
  }
  lastY = y
}
// 다른 섹션의 고정 요소가 메뉴바 위치에 맞출 수 있도록 <html data-nav="...">로 알려 줍니다.
watch(state, (s) => (document.documentElement.dataset.nav = s), { immediate: true })
const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
// 키보드로 메뉴에 들어오면 숨어 있던 메뉴바를 다시 보여줍니다.
const onFocusIn = () => { if (state.value === 'hidden') state.value = 'floating' }
onMounted(() => {
  lastY = window.scrollY
  update()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  cancelAnimationFrame(raf)
})
</script>

<template>
  <a class="skip" href="#main">본문으로 건너뛰기</a>
  <nav
    class="nav"
    :class="[`is-${state}`, { boing }]"
    aria-label="주요 메뉴"
    @focusin="onFocusIn"
    @animationend.self="boing = false"
  >
    <a href="#top" class="wordmark wiggle-hover"><span class="e" aria-hidden="true">👨🏻‍💻</span> {{ profile.name }}</a>
    <ul>
      <li v-for="i in items" :key="i.id"><a :href="`#${i.id}`">{{ i.label }}</a></li>
    </ul>
    <a :href="profile.links.email" class="btn btn--accent cta" @click="burst($event)"><span class="e" aria-hidden="true">👋</span> 연락하기</a>
  </nav>
</template>

<style scoped>
.nav {
  position: fixed; z-index: 100; top: 0; left: 50%; translate: -50% 0;
  width: min(calc(100% - 24px), 920px);
  display: flex; align-items: center; gap: var(--space-5); padding: 8px 8px 8px 20px;
  border-radius: var(--radius-pill); background: rgba(255, 255, 255, 0.72);
  backdrop-filter: blur(16px) saturate(1.4); -webkit-backdrop-filter: blur(16px) saturate(1.4);
  border: 1px solid var(--line);
  transform: translateY(var(--y, 0px)); transform-origin: top;
  transition: transform 0.45s var(--ease), border-radius 0.35s var(--ease), box-shadow 0.3s var(--ease);
}
/* 천장에 붙은 탭: 위는 직각, 아래만 둥글게 */
.nav.is-docked { --y: 0px; border-radius: 0 0 30px 30px; border-top-color: transparent; }
.nav.is-floating { --y: 14px; border-radius: 30px; box-shadow: var(--shadow-lift); }
.nav.is-hidden { --y: calc(-100% - 8px); border-radius: 30px; }
.nav.boing { animation: nav-boing 0.65s var(--ease); }
@keyframes nav-boing {
  0% { transform: translateY(14px); }
  40% { transform: translateY(-5px) scaleY(0.94); }
  65% { transform: translateY(3px) scaleY(1.02); }
  85% { transform: translateY(-1px); }
  100% { transform: translateY(0); }
}
@media (prefers-reduced-motion: reduce) {
  .nav { transition: none; }
}
.wordmark { font-weight: 800; text-decoration: none; display: inline-flex; gap: 6px; align-items: center; }
.wordmark .e { display: inline-block; }
ul { display: flex; gap: var(--space-2); list-style: none; margin: 0 0 0 auto; padding: 0; }
ul a { display: block; padding: 8px 14px; border-radius: var(--radius-pill); font-size: 15px; color: var(--text-2); text-decoration: none; transition: background-color 0.2s, color 0.2s; }
ul a:hover { background: var(--surface-2); color: var(--text); }
.cta { min-height: 44px; }
@media (max-width: 640px) {
  ul { display: none; }
  .cta { margin-left: auto; }
}
</style>
