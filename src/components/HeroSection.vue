<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { profile } from '../data/content'
import { reduceMotion } from '../composables/useReveal'

const photoOk = ref(true)

// 마우스를 따라 이모지들이 살짝 움직입니다 (패럴랙스).
const mx = ref(0)
const my = ref(0)
function onMove(e) {
  if (reduceMotion()) return
  mx.value = (e.clientX / window.innerWidth - 0.5) * 2
  my.value = (e.clientY / window.innerHeight - 0.5) * 2
}
// 스크롤하면 이모지가 위로 흩어집니다.
const sy = ref(0)
let raf = 0
const onScroll = () => {
  if (raf) return
  raf = requestAnimationFrame(() => {
    raf = 0
    sy.value = Math.min(window.scrollY, 800)
  })
}
onMounted(() => {
  if (reduceMotion()) return
  window.addEventListener('mousemove', onMove, { passive: true })
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => {
  window.removeEventListener('mousemove', onMove)
  window.removeEventListener('scroll', onScroll)
  cancelAnimationFrame(raf)
})

// 사진 주위 이모지 배치 (위치 %, 깊이)
const spots = [
  { x: -8, y: 8, d: 1.4 }, { x: 92, y: 2, d: 0.8 }, { x: 100, y: 52, d: 1.2 },
  { x: 86, y: 94, d: 0.9 }, { x: -6, y: 70, d: 1.1 }, { x: 40, y: -8, d: 0.7 },
]
</script>

<template>
  <header id="top" class="hero">
    <div class="container grid">
      <div class="text">
        <p class="hello"><span class="wave" aria-hidden="true">👋</span> 안녕하세요, {{ profile.name }}입니다</p>
        <h1>
          <span v-for="(line, i) in profile.headline.split('\n')" :key="i" class="line" :style="{ '--i': i }">{{ line }}</span>
        </h1>
        <p class="lead">{{ profile.lead }}</p>
        <div class="actions">
          <a href="#work" class="btn btn--accent wiggle-hover"><span class="e" aria-hidden="true">🚀</span> 작업 보기</a>
          <a :href="profile.links.github" class="btn wiggle-hover" target="_blank" rel="noopener"><span class="e" aria-hidden="true">🐙</span> GitHub</a>
        </div>
      </div>

      <div class="visual">
        <div class="blob" aria-hidden="true"></div>
        <figure class="portrait">
          <img v-if="photoOk" :src="profile.photo" :alt="profile.name" fetchpriority="high" @error="photoOk = false" />
          <div v-else class="slot"><span class="slot-emoji float" aria-hidden="true">🙂</span><span class="label">인트로 사진 자리<br />{{ profile.photo }}</span></div>
        </figure>
        <span
          v-for="(e, i) in profile.heroEmojis"
          :key="e"
          class="orbit"
          aria-hidden="true"
          :style="{
            left: spots[i % spots.length].x + '%',
            top: spots[i % spots.length].y + '%',
            transform: `translate(${mx * 14 * spots[i % spots.length].d}px, ${my * 14 * spots[i % spots.length].d}px)`,
            translate: `0 ${-sy * 0.25 * spots[i % spots.length].d}px`,
            opacity: 1 - sy / 700,
          }"
        ><span class="float" :style="{ animationDelay: i * -0.7 + 's' }">{{ e }}</span></span>
      </div>
    </div>
    <a href="#work" class="scroll-hint" aria-label="아래로 스크롤"><span class="bob" aria-hidden="true">👇</span></a>
  </header>
</template>

<style scoped>
.hero { min-height: 100svh; display: flex; align-items: center; padding-block: 120px 80px; position: relative; overflow: hidden; }
.grid { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: var(--space-8); align-items: center; }
.hello { display: inline-flex; gap: 8px; align-items: center; padding: 8px 16px; border-radius: var(--radius-pill); background: var(--surface); box-shadow: var(--shadow); font-weight: 600; margin-bottom: var(--space-5); }
.wave { font-size: 22px; }
h1 { font-size: clamp(40px, 6.2vw, 76px); font-weight: 800; letter-spacing: -0.035em; line-height: 1.15; }
.line { display: block; animation: rise 0.9s var(--spring) both; animation-delay: calc(var(--i) * 0.12s + 0.1s); }
.line:last-child { color: var(--accent); }
@keyframes rise { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: none; } }
.lead { margin-top: var(--space-5); font-size: clamp(18px, 1.6vw, 21px); color: var(--text-2); max-width: 30ch; }
.actions { display: flex; flex-wrap: wrap; gap: var(--space-3); margin-top: var(--space-7); }

.visual { position: relative; aspect-ratio: 1; max-width: 480px; width: 100%; justify-self: center; }
.blob {
  position: absolute; inset: 4%; background: var(--accent-soft);
  border-radius: 42% 58% 63% 37% / 41% 44% 56% 59%; animation: spin-slow 22s linear infinite;
}
.portrait { position: absolute; inset: 12%; margin: 0; border-radius: var(--radius-l); overflow: hidden; background: var(--surface); box-shadow: var(--shadow-lift); rotate: -3deg; transition: rotate 0.5s var(--spring); }
.visual:hover .portrait { rotate: 0deg; }
.portrait img { width: 100%; height: 100%; object-fit: cover; }
.slot { height: 100%; display: grid; place-content: center; justify-items: center; gap: var(--space-3); text-align: center; padding: var(--space-5); }
.slot-emoji { font-size: 72px; display: inline-block; }
.orbit { position: absolute; font-size: clamp(30px, 4vw, 44px); line-height: 1; filter: drop-shadow(0 6px 10px rgba(29, 31, 36, 0.12)); transition: transform 0.4s var(--ease); will-change: transform, translate, opacity; }
.orbit > span { display: inline-block; }

.scroll-hint { position: absolute; left: 50%; bottom: 24px; translate: -50% 0; font-size: 28px; text-decoration: none; }
.bob { display: inline-block; animation: bounce 1.6s ease-in-out infinite; }

@media (max-width: 860px) {
  .grid { grid-template-columns: minmax(0, 1fr); gap: var(--space-7); text-align: center; }
  .text { display: grid; justify-items: center; }
  .lead { margin-inline: auto; }
  .actions { justify-content: center; }
  .visual { max-width: 340px; order: -1; }
  .scroll-hint { display: none; }
}
</style>
