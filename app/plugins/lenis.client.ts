/* Smooth scrolling (Lenis). Only the mouse wheel glides (lerp .05, multiplier 1); touch, keys and anchor jumps stay native. The scroll lock is owned by SiteHeader (menu) and EnquiryOverlay: inline overflow: hidden on <html> → Lenis stops, on release resize() + start(). Reacts ONLY to a real lock change (resize() resets the glide target). Compare: ?smooth=off, tune: ?lerp=.08. Reduced motion: native scrolling. Lenis CSS is not imported: its .lenis-stopped { overflow: clip } would cancel scrollbar-gutter. */
import Lenis from 'lenis'

export default defineNuxtPlugin(() => {
  const root = document.documentElement
  const params = new URLSearchParams(location.search)
  const lenisRef = shallowRef<Lenis | null>(null)
  if (params.get('smooth') === 'off') return { provide: { lenis: lenisRef } }

  const lerp = Math.min(1, Math.max(.02, parseFloat(params.get('lerp') || '') || .05))
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const scrollKeys = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ']
  let lenis: Lenis | null = null
  let observer: MutationObserver | null = null
  let locked = false

  /* native scrolling (key, logo click, anchor) must not stay under a running glide */
  const settle = () => { if (lenis && lenis.isScrolling === 'smooth') (lenis as unknown as { reset(): void }).reset() }
  const onKey = (e: KeyboardEvent) => { if (scrollKeys.includes(e.key)) settle() }
  const syncLock = () => {
    if (!lenis) return
    const now = root.style.overflow === 'hidden'
    if (now === locked) return
    locked = now
    if (locked) lenis.stop()
    else { lenis.resize(); lenis.start() }
  }

  const enable = () => {
    if (lenis) return
    lenis = new Lenis({
      lerp, wheelMultiplier: 1, smoothWheel: true, syncTouch: false, autoRaf: true,
      prevent: node => !!node.closest('[role="dialog"], [data-lenis-prevent]')
    })
    lenisRef.value = lenis
    locked = false
    observer = new MutationObserver(syncLock)
    observer.observe(root, { attributes: true, attributeFilter: ['style'] })
    document.addEventListener('pointerdown', settle, true)
    document.addEventListener('keydown', onKey, true)
    syncLock()
  }
  const disable = () => {
    if (!lenis) return
    observer?.disconnect()
    document.removeEventListener('pointerdown', settle, true)
    document.removeEventListener('keydown', onKey, true)
    lenis.destroy()
    lenis = null
    lenisRef.value = null
  }
  const configure = () => { if (reduced.matches) disable(); else enable() }

  reduced.addEventListener('change', configure)
  configure()
  /* on a route change (privacy-policy ↔ home) a new page height */
  useNuxtApp().hook('page:finish', () => { lenis?.resize() })

  return { provide: { lenis: lenisRef } }
})
