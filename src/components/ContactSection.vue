<script setup>
import { ref } from 'vue'
import { profile } from '../data/content'
import { useReveal, burst } from '../composables/useReveal'

const root = ref(null)
useReveal(root)
const email = profile.links.email.replace('mailto:', '')
const copied = ref(false)
async function copy(e) {
  burst(e, ['📮', '💌', '✨', '👨🏻‍💻'])
  try {
    await navigator.clipboard.writeText(email)
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  } catch {}
}
const elsewhere = [
  { label: 'GitHub', url: profile.links.github, e: '🐙' },
  { label: 'YouTube', url: profile.links.youtube, e: '📺' },
  { label: '이력서 PDF', url: profile.links.resume, e: '📄' },
].filter((l) => l.url)
</script>

<template>
  <section id="contact" ref="root" class="section">
    <div class="container">
      <div class="box" data-reveal>
        <span class="wave big" aria-hidden="true">👋</span>
        <h2>함께 풀고 싶은 문제가 있다면</h2>
        <p>편하게 연락 주세요. 빠르게 답장할게요.</p>
        <div class="actions">
          <a :href="profile.links.email" class="btn btn--accent wiggle-hover" @click="burst($event, ['💌', '✨'])"><span class="e" aria-hidden="true">✉️</span> 메일 보내기</a>
          <button type="button" class="btn wiggle-hover" @click="copy">
            <span class="e" aria-hidden="true">{{ copied ? '✅' : '📋' }}</span>
            <!-- 두 문구를 같은 칸에 겹쳐 두어, 문구가 바뀌어도 버튼 너비가 그대로입니다. -->
            <span class="swap">
              <span :class="{ off: copied }">{{ email }}</span>
              <span :class="{ off: !copied }" aria-live="polite">{{ copied ? '복사했어요' : '' }}</span>
            </span>
          </button>
        </div>
        <div class="links">
          <a v-for="l in elsewhere" :key="l.label" :href="l.url" class="mini wiggle-hover" target="_blank" rel="noopener"><span class="e" aria-hidden="true">{{ l.e }}</span> {{ l.label }}</a>
        </div>
      </div>
    </div>
  </section>
  <footer class="footer">
    <p class="label">© {{ new Date().getFullYear() }} {{ profile.name }} · <span aria-hidden="true">👨🏻‍💻</span> made with Vue</p>
  </footer>
</template>

<style scoped>
.box {
  text-align: center; display: grid; justify-items: center; gap: var(--space-3);
  padding: clamp(40px, 7vw, 88px) var(--space-5); border-radius: var(--radius-l);
  background: var(--surface-3); position: relative; overflow: hidden;
}
.big { font-size: 64px; }
h2 { font-size: clamp(28px, 4vw, 44px); font-weight: 800; }
p { color: var(--text-2); }
.actions { display: flex; flex-wrap: wrap; justify-content: center; gap: var(--space-3); margin-top: var(--space-4); }
.swap { display: inline-grid; }
.swap > span { grid-area: 1 / 1; text-align: center; transition: opacity 0.2s; }
.swap > .off { opacity: 0; }
.links { display: flex; gap: var(--space-2); margin-top: var(--space-3); }
.mini { padding: 8px 14px; border-radius: var(--radius-pill); text-decoration: none; color: var(--text-2); display: inline-flex; gap: 6px; transition: background-color 0.2s; }
.mini .e { display: inline-block; }
.mini:hover { background: var(--surface); color: var(--text); }
.footer { text-align: center; padding: var(--space-6) 0 var(--space-8); }
</style>
