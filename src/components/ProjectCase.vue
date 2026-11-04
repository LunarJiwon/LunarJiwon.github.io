<script setup>
import MediaItem from './MediaItem.vue'
import TodoText from './TodoText.vue'

defineProps({ project: { type: Object, required: true } })
</script>

<template>
  <article class="case card" :aria-label="project.title">
    <header class="head">
      <span class="big-emoji float" aria-hidden="true">{{ project.emoji }}</span>
      <div>
        <p class="label">{{ project.period }}</p>
        <h3>{{ project.title }}</h3>
        <TodoText :text="project.summary" class="summary" />
        <div class="chips">
          <span v-for="s in project.stack" :key="s" class="chip">{{ s }}</span>
        </div>
      </div>
    </header>

    <div v-if="project.media.length" class="media-grid">
      <MediaItem v-for="m in project.media" :key="m.src" :item="m" />
    </div>

    <div class="blocks">
      <div class="block">
        <h4><span aria-hidden="true">🙋</span> 역할</h4>
        <TodoText :text="project.role" />
      </div>
      <div class="block">
        <h4><span aria-hidden="true">🤔</span> 문제</h4>
        <TodoText :text="project.problem" />
      </div>
      <div v-if="project.attempts.length" class="block wide">
        <h4><span aria-hidden="true">🔁</span> 시도와 실패</h4>
        <ol class="steps">
          <li v-for="(a, i) in project.attempts" :key="i">
            <span class="dot" aria-hidden="true">{{ i === project.attempts.length - 1 ? '✅' : '💥' }}</span>
            <TodoText tag="span" :text="a" />
          </li>
        </ol>
      </div>
      <div class="block wide">
        <h4><span aria-hidden="true">💡</span> 해결</h4>
        <TodoText :text="project.solution" />
      </div>
      <div v-if="project.results.length" class="results wide">
        <div v-for="r in project.results" :key="r.label" class="result">
          <strong>{{ r.value }}</strong>
          <span class="label">{{ r.label }}</span>
        </div>
      </div>
      <div class="block wide retro">
        <h4><span aria-hidden="true">📝</span> 회고</h4>
        <TodoText :text="project.retrospective" />
      </div>
    </div>

    <p v-if="project.links.length" class="links">
      <a v-for="l in project.links" :key="l.url" :href="l.url" class="btn wiggle-hover" target="_blank" rel="noopener"><span class="e" aria-hidden="true">🔗</span> {{ l.label }}</a>
    </p>
  </article>
</template>

<style scoped>
.case { padding: clamp(24px, 4vw, 48px); border-radius: var(--radius-l); }
.head { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: var(--space-5); align-items: start; margin-bottom: var(--space-6); }
.big-emoji { font-size: 64px; line-height: 1; display: inline-block; }
h3 { font-size: clamp(24px, 3vw, 32px); font-weight: 800; margin: 4px 0 var(--space-2); }
.summary { color: var(--text-2); }
.chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: var(--space-3); }
.media-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); gap: var(--space-4); margin-bottom: var(--space-6); }
.blocks { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--space-4); }
.block { padding: var(--space-5); border-radius: var(--radius); background: var(--surface-2); min-width: 0; }
.wide { grid-column: 1 / -1; }
h4 { margin: 0 0 var(--space-2); font-size: 16px; display: flex; gap: 8px; align-items: center; }
.steps { list-style: none; margin: 0; padding: 0; display: grid; gap: var(--space-2); }
.steps li { display: grid; grid-template-columns: 28px minmax(0, 1fr); gap: var(--space-2); }
.results { display: flex; flex-wrap: wrap; gap: var(--space-4); }
.result { flex: 1 1 180px; padding: var(--space-5); border-radius: var(--radius); background: var(--surface-3); display: grid; }
.result strong { font-size: clamp(32px, 4vw, 44px); font-weight: 800; color: var(--accent-strong); line-height: 1.1; font-variant-numeric: tabular-nums; }
.retro { background: var(--surface-3); }
.links { margin-top: var(--space-5); display: flex; gap: var(--space-3); }
@media (max-width: 640px) {
  .head { grid-template-columns: minmax(0, 1fr); }
  .big-emoji { font-size: 48px; }
  .blocks { grid-template-columns: minmax(0, 1fr); }
}
</style>
