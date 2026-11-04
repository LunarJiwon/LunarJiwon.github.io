<script setup>
import { ref } from 'vue'
import { story, storyEnd } from '../data/content'
import { useReveal } from '../composables/useReveal'
import MediaItem from './MediaItem.vue'

const root = ref(null)
useReveal(root)
</script>

<template>
  <section id="story" ref="root" class="section story">
    <div class="container">
      <div class="section-head" data-reveal>
        <span class="head-emoji" aria-hidden="true">🌾</span>
        <h2>코딩을 시작한 이유</h2>
        <p>버스가 하루 두 대 오는 마을에서 보안을 공부하기까지의 이야기예요.</p>
      </div>

      <ol class="chapters">
        <li v-for="(c, i) in story" :key="i" class="chapter">
          <p class="when">{{ c.when }}</p>
          <div class="scene">
            <h3 class="head">{{ c.head }}</h3>
            <ul v-if="c.points?.length" class="points">
              <li v-for="(pt, j) in c.points" :key="j">{{ pt }}</li>
            </ul>
            <p v-if="c.body" class="body">{{ c.body }}</p>
            <a v-if="c.link" :href="c.link.href" class="more">{{ c.link.label }}</a>
            <div
              v-if="c.images?.length"
              class="pics"
              :class="{ pair: c.images.length > 1 }"
              :style="c.images.length > 1 && { '--cols': c.images.map((m) => `minmax(0, ${m.ratio ?? 1.6}fr)`).join(' ') }"
            >
              <MediaItem v-for="m in c.images" :key="m.src" class="pic" :item="{ type: 'image', ...m }" />
            </div>
          </div>
        </li>
      </ol>

      <p class="end">{{ storyEnd }}</p>
    </div>
  </section>
</template>

<style scoped>
/* 토스처럼 한 화면에 한 장면: 시기는 왼쪽에 붙어 있고, 큰 문장이 스크롤에 맞춰 떠오릅니다. */
.chapters { list-style: none; margin: 0 auto; padding: 0; max-width: 960px; }
.chapter {
  display: grid; grid-template-columns: minmax(0, 3fr) minmax(0, 7fr); gap: var(--space-7);
  padding-block: var(--space-9); border-top: 1px solid var(--line);
}
.chapter:first-child { border-top: 0; padding-top: 0; }
.when {
  position: sticky; top: 120px; align-self: start;
  font-size: 17px; font-weight: 700; color: var(--accent-strong);
  transition: transform 0.45s var(--ease);
}
/* 메뉴바가 숨으면 그 빈자리만큼 살짝 올라가 화면 위쪽에 자리 잡습니다. */
@media (min-width: 861px) {
  :global(:root[data-nav='hidden'] .story .when) { transform: translateY(-64px); }
}
.scene { display: grid; gap: var(--space-5); min-width: 0; }
.head { font-size: clamp(28px, 4.2vw, 48px); font-weight: 800; letter-spacing: -0.03em; line-height: 1.3; min-width: 0; }
/* 있었던 일은 짧은 목록으로, 그 아래 한 문장이 이야기를 이어 줍니다. */
.points { list-style: none; margin: 0; padding: 0; display: grid; gap: var(--space-3); max-width: 46ch; }
.points li {
  position: relative; padding-left: 22px;
  font-size: clamp(17px, 1.4vw, 19px); color: var(--text-2); line-height: 1.55;
}
.points li::before {
  content: ''; position: absolute; left: 2px; top: 0.72em; width: 8px; height: 8px;
  border-radius: 50%; background: var(--accent);
}
.body { font-size: clamp(18px, 1.6vw, 21px); font-weight: 700; color: var(--text); max-width: 40ch; }
.more {
  justify-self: start; font-weight: 700; color: var(--accent-strong);
  text-decoration: underline; text-underline-offset: 4px; text-decoration-thickness: 2px;
}
.more:hover { color: var(--text); }
.pics { display: grid; gap: var(--space-4); margin-top: var(--space-3); }
/* 칸 너비를 사진 비율만큼 나눠서, 가로·세로 사진이 섞여도 높이가 같아집니다. */
.pics.pair { grid-template-columns: var(--cols); align-items: start; }
@media (max-width: 520px) { .pics.pair { grid-template-columns: minmax(0, 1fr); } }
.end {
  max-width: 960px; margin: var(--space-9) auto 0; text-align: center;
  font-size: clamp(30px, 5vw, 56px); font-weight: 800; letter-spacing: -0.035em; line-height: 1.25;
  text-wrap: balance;
}

/* 스크롤 연동은 지원하는 브라우저에서만. 그 외에는 완성된 화면이 그대로 보입니다. */
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) and (min-width: 40rem) {
    .head, .pic {
      animation: scene-in linear both;
      animation-timeline: view();
      animation-range: entry 10% cover 35%;
    }
    @keyframes scene-in { from { opacity: 0.15; transform: translateY(28px); } to { opacity: 1; transform: none; } }
  }
}

@media (max-width: 860px) {
  .chapter { grid-template-columns: minmax(0, 1fr); gap: var(--space-3); padding-block: var(--space-8); }
  .when { position: static; }
}
</style>
