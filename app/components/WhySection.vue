<script setup lang="ts">
/* Why Memoshome. A large 3 : 4 portrait photo in columns 1–4; heading + text in 5–10 (left edge = the axis after the Coast / Homes vertical rule: column 5 + --gutter); a small 1 : 1 photo in 11–12. Heading + text are one block; the bottoms of the text and the small photo = the large photo's bottom. The large photo keeps its 3 : 4 crop (align-self: end); when the text is taller, it reaches above the photo's top. */
const lead = 'A home abroad should come with local support you can count on, from the day you buy to the years that follow.'
const body = [
  'Buying property in another country is about more than finding the right home. It is about knowing that someone is there to look after it, both before you move in – and long after.',
  'Memoshome takes responsibility throughout the entire journey. They develop and build their own residential projects, sell the properties and continue managing the residential complexes after completion. This means homeowners benefit from an established local team who knows the buildings, understands the details and is there when needed.',
  'Since 2000, Memoshome has completed 48 projects in and around Alanya. That experience brings something particularly valuable when buying abroad: continuity, local knowledge and support beyond the purchase itself.',
  "Maresol brings this experience closer to you, providing an international point of contact and a trusted connection to Memoshome's local team."
]

/* Motion: large photo · heading + text · small photo, each on its own trigger; the small photo moves faster on scroll (anchor = the grid, offset 0 at the centre → the bottoms line up). */
const grid = ref<HTMLElement | null>(null)
const big = ref<HTMLElement | null>(null)
const small = ref<HTMLElement | null>(null)
const title = ref<HTMLElement | null>(null)
const text = ref<HTMLElement | null>(null)
useReveal(() => [photoUnit(big.value!), textUnit([title.value!, text.value!]), photoUnit(small.value!)])
useDrift(() => (small.value && grid.value ? { el: small.value, anchor: grid.value } : null))
</script>

<template>
  <section id="memoshome" class="why sec" aria-labelledby="why-title">
    <div ref="grid" class="why-grid">
      <figure ref="big" class="why-photo photo">
        <span class="why-ratio r-tall" aria-hidden="true"></span>
        <picture>
          <source media="(max-width: 900px)" srcset="/images/content/why-complex-landscape.webp" />
          <img src="/images/content/why-complex.webp" alt="A Memoshome residential complex in Alanya, with its pool and sun loungers" width="1122" height="1402" loading="lazy" decoding="async" />
        </picture>
      </figure>
      <div class="why-main">
        <h2 id="why-title" ref="title" class="t-h2">Why Memoshome</h2>
        <div ref="text" class="why-text">
          <p class="t-lead">{{ lead }}</p>
          <p v-for="(para, i) in body" :key="i" class="t-body title-lead">{{ para }}</p>
        </div>
      </div>
      <figure ref="small" class="why-small photo">
        <img src="/images/content/memoshome-villa.webp" alt="A modern Memoshome villa with a landscaped garden and sea view" width="1254" height="1254" loading="lazy" decoding="async" />
      </figure>
    </div>
  </section>
</template>

<style scoped>
figure { margin: 0; }
p { margin-block: 0; }
.title-lead { margin-top: var(--title-lead); }   /* restores the base.css value; the local p reset overrode it */
.why-grid { display: grid; grid-template-columns: repeat(var(--cols), minmax(0, 1fr)); column-gap: var(--gutter); }

.why-photo { grid-column: 1 / 5; grid-row: 1; align-self: end; position: relative; }   /* height = the 3 : 4 ratio box, doesn't stretch */
.why-ratio { display: block; }
.why-photo img { position: absolute; inset: 0; }

/* heading + text as one block aligned to the photo bottom; the free space stays above the heading. Heading → its paragraph = --title-lead as in Homes */
.why-main { grid-column: 5 / 11; grid-row: 1; padding-left: var(--gutter); display: flex; flex-direction: column; justify-content: flex-end; gap: var(--title-lead); }

.why-small { grid-column: 11 / 13; grid-row: 1; align-self: end; aspect-ratio: 1; }
/* scroll drift (useDrift, fractional-pixel 2D translate): its own layer, otherwise the photo repainted every frame and left horizontal streaks at its old position. Same condition as useDrift. */
@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .why-small { will-change: translate; }
}

/* Phone and narrow tablet: heading, photo and text stacked; the small decorative photo is hidden. */
@media (max-width: 900px) {
  .why-grid { grid-template-columns: minmax(0, 1fr); }
  .why-photo { margin-top: var(--title-gap); }
  .why-text { margin-top: var(--head-gap); }
  .why-photo, .why-main { grid-column: 1; grid-row: auto; }
  .why-main { display: contents; }
  .why-main h2 { order: -1; }
  /* large photo full width at 4 : 3: the hero stays the mobile portrait, the next section is more compact */
  .why-ratio { aspect-ratio: 4 / 3; }
  .why-small { display: none; }
}
</style>
