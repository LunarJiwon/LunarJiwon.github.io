<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({ item: { type: Object, required: true } })
const failed = ref(false)
const imgOk = ref(true)
const videoEl = ref(null)
let io
// item.ratio가 있으면 기본 16:10 대신 그 비율로 보여줍니다 (예: 세로 사진 3 / 4).
const ratioStyle = props.item.ratio ? { aspectRatio: props.item.ratio } : null

// 영상은 화면에 보일 때만 재생합니다.
onMounted(() => {
  if (props.item.type !== 'video' || !videoEl.value) return
  io = new IntersectionObserver(
    ([entry]) => {
      const v = videoEl.value
      if (!v) return
      entry.isIntersecting ? v.play().catch(() => {}) : v.pause()
    },
    { threshold: 0.4 },
  )
  io.observe(videoEl.value)
})
onBeforeUnmount(() => io && io.disconnect())
</script>

<template>
  <figure class="media">
    <video
      v-if="item.type === 'video' && !failed"
      ref="videoEl"
      class="frame"
      :src="item.src"
      :poster="item.poster"
      muted
      loop
      playsinline
      preload="none"
      controls
      @error="failed = true"
    />
    <img v-else-if="item.type === 'image' && imgOk" class="frame" :style="ratioStyle" :src="item.src" :alt="item.caption" loading="lazy" @error="imgOk = false" />
    <div v-else class="frame slot" :style="ratioStyle">
      <span class="e float" aria-hidden="true">{{ item.type === 'video' ? '🎬' : '📸' }}</span>
      <span class="label">{{ item.type === 'video' ? '영상' : '사진' }} 넣을 자리<br />{{ item.src }}</span>
    </div>
    <figcaption v-if="item.caption" class="label">{{ item.caption }}</figcaption>
  </figure>
</template>

<style scoped>
.media { margin: 0; display: grid; gap: var(--space-2); min-width: 0; }
.frame { width: 100%; aspect-ratio: 16 / 10; object-fit: cover; border-radius: var(--radius); background: var(--surface-2); }
.slot { display: grid; place-content: center; justify-items: center; gap: var(--space-2); text-align: center; padding: var(--space-4); border: 2px dashed var(--line); overflow-wrap: anywhere; }
.slot .e { font-size: 44px; display: inline-block; }
</style>
