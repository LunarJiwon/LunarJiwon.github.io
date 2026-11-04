<script setup>
import { ref } from 'vue'
import { profile, awards, giving } from '../data/content'
import { useReveal, burst } from '../composables/useReveal'
import TodoText from './TodoText.vue'

const root = ref(null)
useReveal(root)
</script>

<template>
  <section id="record" ref="root" class="section">
    <div class="container">
      <div class="section-head" data-reveal>
        <span class="head-emoji" aria-hidden="true">🏆</span>
        <h2>수상, 자격, 나눔</h2>
        <TodoText :text="profile.intro" />
      </div>

      <div class="grid">
        <button
          v-for="(a, i) in awards"
          :key="a.title"
          type="button"
          class="tile card"
          :class="{ lead: i === 0 }"
          data-reveal
          :style="{ '--i': i }"
          @click="burst($event, [a.emoji, '✨', '🎉'])"
        >
          <span class="emoji" aria-hidden="true">{{ a.emoji }}</span>
          <span class="rank">{{ a.rank }}</span>
          <span class="name">{{ a.title }}</span>
          <TodoText tag="span" :text="a.year" class="label" />
        </button>
        <div v-for="(g, i) in giving" :key="g.title" class="tile card give" data-reveal :style="{ '--i': i + awards.length }">
          <span class="emoji" aria-hidden="true">{{ g.emoji }}</span>
          <span class="name">{{ g.title }}</span>
          <span class="label">{{ g.desc }}</span>
        </div>
        <div class="tile card stack" data-reveal :style="{ '--i': awards.length + giving.length }">
          <span class="emoji" aria-hidden="true">🧰</span>
          <span class="name">주로 쓰는 것</span>
          <div class="chips"><span v-for="s in profile.stack" :key="s" class="chip">{{ s }}</span></div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: var(--space-4); }
.tile {
  display: grid; align-content: start; gap: var(--space-2); padding: var(--space-5); text-align: left;
  border: 0; color: var(--text); min-width: 0; font: inherit;
  transition: transform 0.35s var(--spring), box-shadow 0.3s var(--ease);
}
button.tile { cursor: pointer; }
.tile:hover { transform: translateY(-6px); box-shadow: var(--shadow-lift); }
.tile:active { transform: scale(0.97); }
/* 이모지는 글자 크기만큼만 차지하고, 왼쪽 아래를 기준으로 커져서 위·오른쪽 빈 곳으로만 자랍니다. */
.emoji {
  font-size: 40px; line-height: 1; display: inline-block; justify-self: start;
  transform-origin: 20% 90%; transition: transform 0.4s var(--spring);
}
.tile:hover .emoji { transform: scale(1.2) rotate(-12deg); }
.rank { font-size: 28px; font-weight: 800; color: var(--accent-strong); }
.name { font-weight: 700; line-height: 1.4; }
.lead { grid-column: span 2; grid-row: span 2; background: var(--surface-3); align-content: center; }
.lead .emoji { font-size: 88px; animation: float 4s ease-in-out infinite; }
.lead .rank { font-size: clamp(56px, 8vw, 96px); line-height: 1; }
.give { background: var(--sky-soft); }
.stack { grid-column: span 2; background: var(--mint-soft); }
.chips { display: flex; flex-wrap: wrap; gap: 6px; }
.stack .chip { background: var(--surface); }
@media (max-width: 960px) { .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 520px) {
  .grid { grid-template-columns: minmax(0, 1fr); }
  .lead, .stack { grid-column: auto; grid-row: auto; }
}
</style>
