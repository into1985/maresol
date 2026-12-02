<script setup lang="ts">
/* Choosing a home. Left: heading + lead + rule + price line (1–4), a vertical rule, right: two columns; the photos step up (4 : 5 → 2 : 3) with bottoms on one line, no text on photos; below each: category + text + link. */
const intro = 'Through Maresol you can choose from new homes Memoshome is still building, where you can buy early and pay in stages, and finished homes across Alanya, ready to use.'
const kinds = [
  { key: 'sea', lines: ['Apartments by', 'the sea'], text: 'Furnished apartments a short walk from the beach, in complexes with pools and a hamam. Easy to use for a few weeks at a time and, where allowed, to rent out while you are away.', cta: 'View apartments', href: 'https://maresol.eu/properties?propertyTypes=apartment', src: '/images/content/apartments.webp', w: 1254, h: 1254, alt: 'Renda Park, a completed Memoshome residential complex in Oba' },
  { key: 'villa', lines: ['Villas on', 'the hill'], text: 'Private houses above Alanya with their own pools, terraces and views across the coast. Room for family and guests, and enough privacy to feel far from the town below.', cta: 'View villas', href: 'https://maresol.eu/properties?propertyTypes=house', src: '/images/content/villas.webp', w: 971, h: 1619, alt: 'Modern villa with a garden and private pool beside a wooded hillside' },
]

/* Motion: heading + lead · rule + price line · photos as a group (trigger = tallest photo, left to right .12 s) · card texts as a group (each card as a whole). ≤ 900 px cards stacked → each photo and text on its own trigger. */
const root = ref<HTMLElement | null>(null)
useReveal(() => {
  const r = root.value!
  const q = <T extends HTMLElement>(s: string) => r.querySelector<T>(s)!
  const items = [...r.querySelectorAll<HTMLElement>('.a-item')]
  const photos = items.map(i => photoUnit(i.querySelector<HTMLElement>('.a-photo')!))
  const texts = items.map(i => textUnit([...i.querySelectorAll<HTMLElement>('.a-title, .title-text, .ex')], 0))
  const intro = [textUnit([q('#homes-title'), q('.intro .t-lead')]), textUnit([q('.intro .rule'), q('.intro .is-soft')], 0)]
  if (matchMedia('(max-width: 900px)').matches) return [...intro, ...items.flatMap((_, i) => [photos[i]!, texts[i]!])]
  const tallest = items.map(i => i.querySelector<HTMLElement>('.a-photo')!).sort((x, y) => x.getBoundingClientRect().top - y.getBoundingClientRect().top)[0]
  return [...intro, groupUnit(photos, MOTION.group, tallest), groupUnit(texts)]
})
</script>

<template>
  <section id="homes" ref="root" class="ch sec sec--flush-top" aria-labelledby="homes-title">
    <div class="grid">
      <div class="intro">
        <h2 id="homes-title" class="t-h2">Choosing a home</h2>
        <p class="t-lead title-lead">{{ intro }}</p>
        <span class="rule" aria-hidden="true" />
        <p class="t-body is-soft">Properties are for sale in all price categories and with flexible payment plans.</p>
      </div>

      <ul class="kinds a" role="list">
        <li v-for="(k, i) in kinds" :key="k.key" class="a-item" :style="{ '--i': i }">
          <div class="a-top">
            <figure class="photo a-photo">
              <img :src="k.src" :alt="k.alt" :width="k.w" :height="k.h" loading="lazy" decoding="async" />
            </figure>
          </div>
          <h3 class="t-h3 a-title"><span class="ln">{{ k.lines[0] }}</span> <span class="ln">{{ k.lines[1] }}</span></h3>
          <p class="t-body title-text">{{ k.text }}</p>
          <p class="t-body ex"><a class="link u-link" :href="k.href" target="_blank" rel="noopener noreferrer"><span>{{ k.cta }} <span class="arr" aria-hidden="true">→</span></span></a></p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
figure { margin: 0; }
p, h3, ul { margin-block: 0; }
ul { padding: 0; list-style: none; }
.title-lead { margin-top: var(--title-lead); }   /* restores the base.css value; the local p reset overrode it */
.title-text { margin-top: var(--title-text); }
.grid { display: grid; grid-template-columns: repeat(var(--cols), minmax(0, 1fr)); column-gap: var(--gutter); }
.photo img { width: 100%; height: 100%; object-fit: cover; display: block; }

.intro { grid-column: 1 / 5; align-self: center; }
.rule { display: block; width: var(--head-gap); margin-block: var(--head-gap) var(--title-lead); border-top: var(--hair) solid var(--rule); }
.kinds { grid-column: 5 / 13; padding-left: var(--gutter); border-left: var(--hair) solid var(--rule); }
.ex { margin-top: var(--title-lead); }
.link { color: var(--accent); cursor: pointer; }   /* line: base.css .u-link; here hover turns the text ink and moves the arrow right */
.arr { display: inline-block; transition: translate var(--dur-line) var(--ease-ui); }
@media (hover: hover) and (pointer: fine) {
  .link:hover { color: var(--ink); }
  .link:hover .arr { translate: var(--arrow-shift) 0; }
}

/* steps: the photos grow, bottoms on one line */
.a { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); grid-template-rows: auto auto auto auto; column-gap: var(--gutter); }
.a-item { display: grid; grid-row: span 4; grid-template-rows: subgrid; }
.a-top { align-self: end; }
.a-photo { position: relative; aspect-ratio: 4 / 5; }
.a-item:nth-child(2) .a-photo { aspect-ratio: 2 / 3; }
.a-title { margin-top: var(--gap); }   /* photo → its title: one card */
/* Two lines at the given break, but only when the column fits the longest first line (“Apartments by” ≈ 6.15 × t-h3; t-h3 is 26 px at ≤ 1300 px → 160 px). Narrower columns wrap normally, otherwise the title would take three lines. */
.a-title { container-type: inline-size; }   /* NB: not on .a-item — a container disables subgrid */
@container (min-width: 10.25rem) { .a-title .ln { display: block; } }   /* column width, not a viewport breakpoint */

@media (max-width: 900px) {
  .grid { grid-template-columns: minmax(0, 1fr); }
  .intro, .kinds { grid-column: 1; grid-row: auto; }
  .intro > .t-lead { margin-top: var(--title-gap); }
  .kinds { padding-left: 0; border-left: 0; margin-top: var(--head-gap); }
  .a { grid-template-columns: minmax(0, 1fr); grid-template-rows: none; row-gap: var(--head-gap); }
  .a-item { display: block; grid-row: auto; }
  .a-title .ln { display: inline; }
  .a-item .a-photo, .a-item:nth-child(n) .a-photo { aspect-ratio: 1; }
}
</style>
