<script setup lang="ts">
import type { Unit } from '~/composables/useMotion'
/* A complete ownership experience. Heading, lead, rows and note in the left column (1–7); the photo on the right (8–13) starts at the heading top, height ≤ 78svh, and sticks through the whole left column (the caption ends on the note line). Photo and caption follow the active row: by the scroll line, or on real mouse movement. Phone: a photo in each row. Photos images/content/ (1122 × 1402). */
const items = [
  { key: 'arrive', name: 'Before you arrive', text: 'A transfer from the airport whatever time you land, the home cleaned and ready, and groceries in the fridge when you walk in.', src: '/images/content/arrive-home.webp', alt: 'A traveller with a suitcase walking to a car waiting with its door open at the airport' },
  { key: 'there', name: 'While you are there', text: 'Where the complex has the facilities, massage and hamam treatments can be arranged with staff who visit.', src: '/images/content/own-there.webp', alt: 'A therapist preparing a massage table on a terrace above the sea' },
  { key: 'away', name: 'While you are away', text: "Regular inspections and upkeep, and Memoshome’s own team for repairs, from plumbing and electrics to air conditioning and the garden.", src: '/images/content/own-away.webp', alt: 'A gardener pruning a lemon tree beside a modern home' },
  { key: 'rent', name: 'If you rent it out', text: 'Help organising lettings, cleaning and changeovers between guests, and the practical side of hosting.', src: '/images/content/own-rent.webp', alt: 'A bright living room and dining table set for guests, with open doors to a terrace and the hills' },
  { key: 'year', name: 'All year', text: 'The owner app shows your bills, payments, property expenses and rental income in one place. You can order services through it, and reach the team around the clock if something urgent comes up.', src: '/images/content/owner-app.webp', alt: 'An owner checking the Memoshome owner app on his phone on a terrace above the bay' },
]
const active = ref(0)
let last = { x: -1, y: -1 }
const onMove = (i: number, e: PointerEvent) => {
  if (e.pointerType !== 'mouse' || (e.clientX === last.x && e.clientY === last.y)) return
  last = { x: e.clientX, y: e.clientY }
  active.value = i
}
const rows = ref<HTMLElement[]>([])
let raf = 0
const pickByScroll = () => {
  raf = 0
  const mid = window.innerHeight * .6   /* switch line at 60 %: “All year” switches while the photo is still sticky (at the centre line only after the sticky ends; at 70 % rows 2–3 switched before sticking) */
  let best = 0
  rows.value.forEach((el, i) => { if (el.getBoundingClientRect().top <= mid) best = i })
  const end = rows.value.length - 1
  if (end >= 0 && rows.value[end]!.getBoundingClientRect().bottom <= window.innerHeight && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) best = end
  if (best !== active.value) active.value = best
}
const onScroll = () => { if (!raf) raf = requestAnimationFrame(pickByScroll) }
onMounted(() => { window.addEventListener('scroll', onScroll, { passive: true }); pickByScroll() })
onBeforeUnmount(() => { window.removeEventListener('scroll', onScroll); if (raf) cancelAnimationFrame(raf) })

/* Motion: first entry only, the switching stays. Photo (the active one settles in the frame), heading +.4 s, lead + caption +.2 s; rows (h3, text +.2 s) and note on their own triggers; hairlines static. ≤ 900 px each row photo on its own. */
const root = ref<HTMLElement>()
/* Row hairlines reveal with the row text (otherwise an empty frame of lines showed first). Transparent while hidden, they fade with the text duration and curve; the active row's dark line only then too. */
const withLine = (row: HTMLElement, u: Unit): Unit => {
  const T = MOTION.text
  let t = 0
  const clear = () => { clearTimeout(t); ['border-top-color', 'border-bottom-color', 'transition'].forEach(p => row.style.removeProperty(p)) }
  return {
    el: u.el,
    hide() { u.hide(); row.style.borderTopColor = row.style.borderBottomColor = 'transparent' },
    play(delay = 0) {
      row.style.transition = `border-color ${T.dur}ms ${T.ease} ${delay}ms`
      row.style.removeProperty('border-top-color'); row.style.removeProperty('border-bottom-color')
      t = window.setTimeout(clear, delay + T.dur)
      u.play(delay)
    },
    finish() { clear(); u.finish() },
  }
}
useReveal(() => {
  const r = root.value!
  const q = <T extends HTMLElement>(s: string, el: HTMLElement = r) => el.querySelector<T>(s)!
  const li = [...r.querySelectorAll<HTMLElement>('.row')]
  const rowText = li.map(el => withLine(el, textUnit([q('h3', el), q('.row-text', el)])))
  const note = textUnit([q('.note')])
  if (matchMedia('(max-width: 900px)').matches)
    return [textUnit([q('#own-title'), q('.text > .t-lead')]), ...li.flatMap((el, i) => [rowText[i]!, photoUnit(q('.inline', el))]), note]
  const frame = q('.frame')
  const head = groupUnit([textUnit([q('#own-title')]), textUnit([q('.text > .t-lead'), q('.cap')], 0)], 200)
  return [groupUnit([photoUnit(frame, q('img.is-on', frame)), head], 400, frame), ...rowText, note]
})
</script>

<template>
  <section ref="root" id="ownership" class="own sec sec--flush-top" aria-labelledby="own-title">
    <div class="grid">
      <div class="text">
        <h2 id="own-title" class="t-h2">A complete ownership experience</h2>
        <p class="t-lead title-lead">Most of what a home abroad needs happens while you are somewhere else.</p>
        <ul class="list" role="list">
          <li v-for="(it, i) in items" :key="it.key" ref="rows" class="row" :class="{ 'is-active': active === i }" @pointermove="onMove(i, $event)">
            <h3 class="t-h3">{{ it.name }}</h3>
            <p class="t-body row-text">{{ it.text }}</p>
            <figure class="inline photo r-landscape" :class="{ 'inline--away': it.key === 'away' }"><img :src="it.src" :alt="it.alt" width="1122" height="1402" loading="lazy" decoding="async" /></figure>
          </li>
        </ul>
        <p class="note t-note is-soft">Services vary from property to property and are confirmed for each home.</p>
      </div>
      <div class="stage-col" aria-hidden="true">
        <figure class="stage">
          <div class="frame photo r-portrait">
            <img v-for="(it, i) in items" :key="it.key" :src="it.src" alt="" :class="{ 'is-on': active === i }" width="1122" height="1402" loading="lazy" decoding="async" />
          </div>
          <figcaption class="cap t-label">
            <span v-for="(it, i) in items" :key="it.key" :class="{ 'is-on': active === i }">{{ it.name }}</span>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>

<style scoped>
figure { margin: 0; }
p, h2, h3, ul { margin-block: 0; }
ul { padding: 0; list-style: none; }
.title-lead { margin-top: var(--title-lead); }
.grid { display: grid; grid-template-columns: repeat(var(--cols), minmax(0, 1fr)); column-gap: var(--gutter); }

.text { grid-column: 1 / 7; }
.list { margin-top: var(--head-gap); }
.row { padding-block: var(--gap); border-top: var(--hair) solid var(--rule); transition: border-top-color var(--dur-ui) var(--ease-ui); }
.row:last-child { border-bottom: var(--hair) solid var(--rule); }
.row.is-active { border-top-color: var(--ink); }
.row-text { margin-top: var(--title-text); }
.inline { display: none; }
.note { padding-top: var(--gap); }

/* the column stretches to the left column's height → the sticky photo runs until the note line */
.stage-col { grid-column: 8 / 13; }
.stage { position: sticky; top: var(--head-gap); width: min(100%, var(--sticky-photo-w)); }
.frame { display: grid; }
.frame > img { grid-area: 1 / 1; width: 100%; height: 100%; object-fit: cover; opacity: 0; transition: opacity var(--dur-ui) var(--ease-ui); }
.frame > img.is-on { opacity: 1; }
.cap { display: grid; margin-top: var(--s-3); }
.cap > span { grid-area: 1 / 1; opacity: 0; transition: opacity var(--dur-ui) var(--ease-ui); }
.cap > span.is-on { opacity: 1; }

@media (max-width: 900px) {
  .grid { grid-template-columns: minmax(0, 1fr); }
  .text { grid-column: 1; }
  .text > .t-lead { margin-top: var(--title-gap); }
  .row, .row:last-child { border-block: 0; }   /* stacked view has no hairlines */
  .inline { display: block; min-height: 0; margin-top: var(--title-lead); aspect-ratio: 4 / 3; }   /* 4 : 3 crop (cover), not the portrait's natural height */
  .inline--away img { object-position: 50% 68%; }
  .stage-col { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .frame > img, .cap > span, .row { transition: none; }
}
</style>
