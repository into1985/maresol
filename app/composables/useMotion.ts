/* Page motion vocabulary. K2 photo: a mask on the figure, bottom to top, while the photo settles in its frame. Text: a unit (heading + nearby block), opacity + a small rise. K3 drift: a side photo moves faster on scroll, offset 0 at the section centre (mouse > 900 px + Lenis only).

   Trigger: the unit's top at 85 % vh (photos at the screen bottom), once. On scroll (Lenis writes native scroll) pending units are checked: on screen → plays, jumped past (bottom above the screen, e.g. a menu jump) → final state at once. A unit already visible at load stays in its final state (anchor / mid-page load: nothing flashes or stays hidden). Reduced motion: nothing is hidden. Inline styles are removed at the end (final state = the static page). */

export const MOTION = {
  trigger: .85,
  photoTrigger: 1,   /* photos start at the screen bottom: the curve's slow start is spent on entering */
  photo: { mask: 1600, zoom: 2400, from: 1.15, lead: 250, ease: 'cubic-bezier(.76,0,.24,1)' },
  text: { dur: 1600, rise: 10, step: 200, ease: 'cubic-bezier(.25,1,.5,1)' },
  drift: .1,
  group: 120,   /* group step (Homes cards) */
  intro: { title: 400, cap: 2500 },   /* hero intro: heading +.4 s; readiness cap */
}

/* Hero flash guard: an inline head script before CSS; 4 s fallback → data-mo-late = static */
export const INTRO_GUARD = "(function(){var h=document.documentElement;if(location.hash||matchMedia('(prefers-reduced-motion: reduce)').matches)return;h.classList.add('mo-intro');setTimeout(function(){if(h.classList.contains('mo-intro')){h.classList.remove('mo-intro');h.setAttribute('data-mo-late','')}},4000)})()"

/* Hero: time-based intro on load — photo (mask + zoom), then the heading and the lead. get() returns the photo and the text elements in order. No scroll offset. */
export function useHeroMotion(get: () => { fig: HTMLElement; text: HTMLElement[] } | null) {
  const P = MOTION.photo, T = MOTION.text, I = MOTION.intro
  let parts: { fig: HTMLElement; text: HTMLElement[] } | null = null
  const root = () => document.documentElement

  const animate = (el: HTMLElement, kf: Keyframe[], o: KeyframeAnimationOptions, ...props: string[]) => {
    const a = el.animate(kf, { ...o, fill: 'both' })
    track(el, [...(anims.get(el) ?? []), a])
    a.finished.then(() => { a.cancel(); props.forEach(p => el.style.removeProperty(p)) }).catch(() => {})
  }
  const play = () => {
    if (!parts) return
    const { fig, text } = parts
    const img = fig.querySelector('img') as HTMLImageElement
    fig.style.clipPath = 'inset(100% 0 0 0)'; img.style.transform = `scale(${P.from})`
    animate(fig, [{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)' }], { duration: P.mask, easing: P.ease }, 'clip-path')
    animate(img, [{ transform: `scale(${P.from})` }, { transform: 'scale(1)' }], { duration: P.zoom, delay: -P.lead, easing: P.ease }, 'transform')
    text.forEach((e, i) => {
      e.style.opacity = '0'; e.style.translate = `0 ${T.rise}px`
      animate(e, [{ opacity: 0, translate: `0 ${T.rise}px` }, { opacity: 1, translate: '0 0' }], { duration: T.dur, delay: I.title + i * T.step, easing: T.ease }, 'opacity', 'translate')
    })
  }

  onMounted(async () => {
    parts = get()
    if (!parts || !root().classList.contains('mo-intro')) return   /* anchor, reduced, late → static */
    const ready = Promise.all([document.fonts.ready, (parts.fig.querySelector('img') as HTMLImageElement).decode().catch(() => {})])
    await Promise.race([ready, new Promise(r => setTimeout(r, I.cap))])
    if (!root().classList.contains('mo-intro')) return
    /* inline start state before the class is removed (no flash); a restored scroll position below the hero → no intro */
    const past = parts.fig.closest('section')!.getBoundingClientRect().bottom <= 0
    if (!past) play()
    root().classList.remove('mo-intro')
  })
  onBeforeUnmount(() => {
    if (parts) [parts.fig, ...parts.text, parts.fig.querySelector('img') as HTMLElement].forEach(stop)
    parts?.fig.style.removeProperty('clip-path')
    root().classList.remove('mo-intro')
  })
}

export type Unit = { el: HTMLElement; at?: number; hide(): void; play(delay?: number): void; finish(): void }   /* at = trigger line (fraction of vh), default MOTION.trigger */

const anims = new WeakMap<HTMLElement, Animation[]>()
const track = (el: HTMLElement, a: Animation[]) => anims.set(el, a)
const stop = (el: HTMLElement) => { anims.get(el)?.forEach(a => a.cancel()); anims.delete(el) }

/* K2: a frame (overflow clip) + a moving inner element; img by default, the logo mark svg on the More band */
export function photoUnit(fig: HTMLElement, inner?: HTMLElement | SVGElement): Unit {
  const img = (inner ?? fig.querySelector('img')) as HTMLElement
  const P = MOTION.photo
  const finish = () => {
    stop(fig); stop(img)
    fig.style.removeProperty('clip-path'); img.style.removeProperty('transform')
  }
  return {
    el: fig,
    at: MOTION.photoTrigger,
    hide() { fig.style.clipPath = 'inset(100% 0 0 0)'; img.style.transform = `scale(${P.from})` },
    async play(delay = 0) {
      if (img instanceof HTMLImageElement) { img.loading = 'eager'; try { await img.decode() } catch {} }
      const a = fig.animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)' }], { duration: P.mask, delay, easing: P.ease, fill: 'both' })
      const b = img.animate([{ transform: `scale(${P.from})` }, { transform: 'scale(1)' }], { duration: P.zoom, delay: delay - P.lead, easing: P.ease, fill: 'both' })
      track(fig, [a]); track(img, [b])
      a.finished.then(() => { a.cancel(); fig.style.removeProperty('clip-path') }).catch(() => {})
      b.finished.then(() => { b.cancel(); img.style.removeProperty('transform') }).catch(() => {})
    },
    finish,
  }
}

/* Text: elements in sequence (default step .2 s; 0 = one block), trigger = the first element */
export function textUnit(els: HTMLElement[], step: number = MOTION.text.step): Unit {
  const T = MOTION.text
  const finish = () => els.forEach(el => { stop(el); el.style.removeProperty('opacity'); el.style.removeProperty('translate') })
  return {
    el: els[0]!,
    hide() { els.forEach(el => { el.style.opacity = '0'; el.style.translate = `0 ${T.rise}px` }) },
    play(delay = 0) {
      els.forEach((el, i) => {
        const a = el.animate([{ opacity: 0, translate: `0 ${T.rise}px` }, { opacity: 1, translate: '0 0' }], { duration: T.dur, delay: delay + i * step, easing: T.ease, fill: 'both' })
        track(el, [a])
        a.finished.then(() => { a.cancel(); el.style.removeProperty('opacity'); el.style.removeProperty('translate') }).catch(() => {})
      })
    },
    finish,
  }
}

/* Group: several units on one trigger (the first by default), stepped (Homes: cards left to right .12 s) */
export function groupUnit(units: Unit[], step: number = MOTION.group, trigger?: HTMLElement): Unit {
  return {
    el: trigger ?? units[0]!.el,
    at: units[0]!.at,
    hide() { units.forEach(u => u.hide()) },
    play(delay = 0) { units.forEach((u, i) => u.play(delay + i * step)) },
    finish() { units.forEach(u => u.finish()) },
  }
}

/* Units per section. build() runs in onMounted (DOM ready). */
export function useReveal(build: () => Unit[]) {
  let pending: Unit[] = []
  let all: Unit[] = []
  let raf = 0
  const check = () => {
    raf = 0
    pending = pending.filter(u => {
      const r = u.el.getBoundingClientRect()
      if (r.top >= innerHeight * (u.at ?? MOTION.trigger)) return true
      if (r.bottom < 0) u.finish()
      else u.play()
      return false
    })
    if (!pending.length) removeEventListener('scroll', onScroll)
  }
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(check) }
  let alive = true
  onMounted(async () => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    /* position read from the finished layout: at onMounted CSS (dev) and fonts may not be applied yet (the Why photo measured 635 px instead of 1048 px → treated as visible and stayed static) */
    if (document.readyState !== 'complete') await new Promise(r => addEventListener('load', r, { once: true }))
    await document.fonts.ready
    await new Promise(r => { requestAnimationFrame(r); setTimeout(r, 100) })
    if (!alive) return
    all = build()
    /* already on screen (anchor, mid-page load, early scroll, tall screen) → stays static; visible content is never hidden, not even in the bottom 15 % of the screen (Coast: airports there on a direct anchor) */
    pending = all.filter(u => u.el.getBoundingClientRect().top >= innerHeight)
    pending.forEach(u => u.hide())
    if (pending.length) addEventListener('scroll', onScroll, { passive: true })
  })
  onBeforeUnmount(() => { alive = false; removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); all.forEach(u => u.finish()) })
}

/* K3: el moves (anchor centre − screen centre) × k. Anchor = a static wrapper (not el itself). */
export function useDrift(get: () => { el: HTMLElement; anchor: HTMLElement } | null, k = MOTION.drift) {
  const nuxt = useNuxtApp() as unknown as { $lenis?: Ref<unknown> }
  let mq: MediaQueryList | null = null
  let raf = 0
  let t: { el: HTMLElement; anchor: HTMLElement } | null = null
  const on = () => !!(mq?.matches && nuxt.$lenis?.value)
  const update = () => {
    raf = 0
    if (!t) return
    if (!on()) { t.el.style.removeProperty('translate'); return }
    const r = t.anchor.getBoundingClientRect()
    t.el.style.translate = `0 ${((r.top + r.height / 2 - innerHeight / 2) * k).toFixed(2)}px`
  }
  const req = () => { if (!raf) raf = requestAnimationFrame(update) }
  onMounted(() => {
    mq = matchMedia('(hover: hover) and (pointer: fine) and (min-width: 901px) and (prefers-reduced-motion: no-preference)')
    t = get()
    addEventListener('scroll', req, { passive: true }); addEventListener('resize', req); mq.addEventListener('change', req)
    req()
  })
  onBeforeUnmount(() => {
    removeEventListener('scroll', req); removeEventListener('resize', req); mq?.removeEventListener('change', req)
    cancelAnimationFrame(raf); t?.el.style.removeProperty('translate')
  })
}
