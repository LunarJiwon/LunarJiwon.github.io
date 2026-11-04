import { onMounted, onBeforeUnmount } from 'vue'

export const reduceMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// [data-reveal] 요소가 화면에 들어오면 한 번 통통 튀며 나타납니다.
// 같은 묶음 안에서 style="--i: 순서"를 주면 차례로 등장합니다.
export function useReveal(rootRef) {
  let io
  onMounted(() => {
    const els = rootRef.value.querySelectorAll('[data-reveal]')
    if (reduceMotion() || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'))
      return
    }
    io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        }),
      { rootMargin: '0px 0px -8% 0px' },
    )
    els.forEach((el) => io.observe(el))
  })
  onBeforeUnmount(() => io && io.disconnect())
}

// 클릭한 자리에서 이모지가 퐁퐁 터집니다.
export function burst(event, emojis = ['👨🏻‍💻', '✨', '💛', '🎉']) {
  if (reduceMotion()) return
  const x = event.clientX || window.innerWidth / 2
  const y = event.clientY || window.innerHeight / 2
  for (let i = 0; i < 12; i++) {
    const s = document.createElement('span')
    s.textContent = emojis[i % emojis.length]
    s.setAttribute('aria-hidden', 'true')
    const angle = (Math.PI * 2 * i) / 12
    const dist = 60 + Math.random() * 70
    Object.assign(s.style, {
      position: 'fixed', left: `${x}px`, top: `${y}px`, zIndex: 9999, pointerEvents: 'none',
      fontSize: `${18 + Math.random() * 14}px`, translate: '-50% -50%',
      animation: 'burst 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards',
    })
    s.style.setProperty('--dx', `${Math.cos(angle) * dist}px`)
    s.style.setProperty('--dy', `${Math.sin(angle) * dist}px`)
    s.style.setProperty('--rot', `${Math.random() * 120 - 60}deg`)
    document.body.appendChild(s)
    setTimeout(() => s.remove(), 1000)
  }
}
