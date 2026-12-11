<script setup>
import { ref, nextTick } from 'vue'
import { projects } from '../data/content'
import { useReveal } from '../composables/useReveal'
import ProjectCase from './ProjectCase.vue'

const root = ref(null)
useReveal(root)

// 카드를 누르면 아래에 과정이 열립니다. 처음엔 첫 번째가 열려 있습니다.
const openId = ref(projects[0]?.id)
async function choose(id) {
  openId.value = id
  await nextTick()
  document.getElementById('case')?.scrollIntoView({ block: 'start' })
}
const tints = ['var(--surface-3)', 'var(--sky-soft)', 'var(--lilac-soft)', 'var(--mint-soft)']
</script>

<template>
  <section id="work" ref="root" class="section">
    <div class="container">
      <div class="section-head" data-reveal>
        <span class="head-emoji" aria-hidden="true">🧩</span>
        <h2>주변에서 문제를 발견하고, 새로운 시각으로 해결한 프로젝트들</h2>
        <p>카드를 누르면 어떤 문제로, 어떻게 해결했는지 확인할 수 있어요.</p>
      </div>

      <ul class="cards" :style="{ '--n': projects.length }">
        <li v-for="(p, i) in projects" :key="p.id" data-reveal :style="{ '--i': i }">
          <button
            type="button"
            class="pcard"
            :class="{ 'is-open': openId === p.id }"
            :style="{ '--tint': tints[i % tints.length] }"
            :aria-expanded="openId === p.id"
            aria-controls="case"
            @click="choose(p.id)"
          >
            <span class="icon" aria-hidden="true"><span class="e">{{ p.emoji }}</span></span>
            <span class="t">{{ p.title }}</span>
            <span class="label">{{ p.stack.slice(0, 3).join(' · ') }}</span>
          </button>
        </li>
      </ul>

      <div id="case">
        <Transition name="case" mode="out-in">
          <ProjectCase :key="openId" :project="projects.find((p) => p.id === openId)" />
        </Transition>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* 큰 화면에서는 프로젝트 수만큼 한 줄에 놓습니다. */
.cards { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(var(--n, 4), minmax(0, 1fr)); gap: var(--space-4); }
.pcard {
  width: 100%; height: 100%; display: grid; align-content: start; gap: var(--space-3); text-align: left;
  padding: var(--space-5); border: 2px solid transparent; border-radius: var(--radius); background: var(--surface);
  box-shadow: var(--shadow); color: var(--text); cursor: pointer;
  transition: transform 0.35s var(--spring), box-shadow 0.3s var(--ease), border-color 0.2s;
}
.pcard:hover { transform: translateY(-6px) rotate(-1deg); box-shadow: var(--shadow-lift); }
.pcard:active { transform: scale(0.98); }
.pcard.is-open { border-color: var(--accent); }
.icon { width: 64px; height: 64px; border-radius: 20px; background: var(--tint); display: grid; place-items: center; font-size: 34px; }
.icon .e { display: inline-block; transition: transform 0.4s var(--spring); }
.pcard:hover .icon .e, .pcard.is-open .icon .e { transform: scale(1.2) rotate(-10deg); }
.pcard:hover .icon .e { animation: wiggle 0.6s ease-in-out; }
.t { font-weight: 700; font-size: 18px; line-height: 1.4; }
#case { scroll-margin-top: 96px; margin-top: var(--space-7); }
.case-enter-active { transition: opacity 0.45s var(--ease), transform 0.55s var(--spring); }
.case-leave-active { transition: opacity 0.2s var(--ease), transform 0.2s var(--ease); }
.case-enter-from { opacity: 0; transform: translateY(24px) scale(0.98); }
.case-leave-to { opacity: 0; transform: translateY(-8px); }
@media (max-width: 1100px) { .cards { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
@media (max-width: 960px) { .cards { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 480px) { .pcard { padding: var(--space-4); } .icon { width: 52px; height: 52px; font-size: 28px; } .t { font-size: 16px; } }
</style>
