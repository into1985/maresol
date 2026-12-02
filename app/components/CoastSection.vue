<script setup lang="ts">
/* Oba and the coast around it. Columns as in Homes: left 1–4 | right 5–12 with a vertical rule. Left: heading on top, airports at the bottom (name t-label, time t-body); right: 16 : 10 photo + paragraphs. */
const airports = [
  { name: 'Gazipaşa–Alanya Airport', time: 'About 30 to 45 minutes' },
  { name: 'Antalya Airport', time: 'About two hours' },
]
const p1 = 'Just east of central Alanya, Oba is an established residential neighbourhood between the Mediterranean and the Taurus foothills. It is a place people live in, not only a holiday area: supermarkets, pharmacies, banks and bakeries sit alongside the cafés and restaurants, and there is a market every Monday.'
const p2 = 'A promenade follows the beach for walking, running and cycling. Gyms, tennis and padel courts are close by, and the Alanyum shopping centre covers what the local shops do not. Depending on the home, much of this is within walking distance.'
const note = 'Travel times vary with traffic and property location. Transport from either airport can be arranged.'

/* Motion: photo · heading · paragraphs (second +.2 s) · airports block as a whole, each on its own trigger */
const title = ref<HTMLElement | null>(null)
const photo = ref<HTMLElement | null>(null)
const p1El = ref<HTMLElement | null>(null)
const p2El = ref<HTMLElement | null>(null)
const info = ref<HTMLElement | null>(null)
useReveal(() => [photoUnit(photo.value!), textUnit([title.value!]), textUnit([p1El.value!, p2El.value!]), textUnit([info.value!])])
</script>

<template>
  <section id="oba" class="cs sec sec--flush-top" aria-labelledby="coast-title">
    <div class="grid">
      <div class="a-left">
        <h2 id="coast-title" ref="title" class="t-h2">Oba and the coast around it</h2>
        <div ref="info" class="a-info">
          <span class="rule" aria-hidden="true" />
          <div v-for="a in airports" :key="a.name" class="a-air">
            <p class="t-label">{{ a.name }}</p>
            <p class="t-body">{{ a.time }}</p>
          </div>
          <p class="t-note is-soft title-lead">{{ note }}</p>
        </div>
      </div>
      <div class="a-right">
        <figure ref="photo" class="photo a-photo"><img src="/images/content/alanya.webp" alt="The seafront promenade in Alanya, lined with palms and benches above the sea" width="1586" height="992" loading="lazy" decoding="async" /></figure>
        <p ref="p1El" class="t-lead a-p1">{{ p1 }}</p>
        <p ref="p2El" class="t-body title-lead">{{ p2 }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
p { margin-block: 0; }
figure { margin: 0; }
.title-lead { margin-top: var(--title-lead); }   /* restores the base.css value; the local p reset overrode it */
.grid { display: grid; grid-template-columns: repeat(var(--cols), minmax(0, 1fr)); column-gap: var(--gutter); }
.photo img { width: 100%; height: 100%; object-fit: cover; display: block; }

/* columns as in Homes: left 1–4, right 5–12 with a vertical rule and --gutter */
.a-left { grid-column: 1 / 5; display: flex; flex-direction: column; justify-content: space-between; gap: var(--head-gap); }
.a-right { grid-column: 5 / 13; padding-left: var(--gutter); border-left: var(--hair) solid var(--rule); }
.a-photo { aspect-ratio: var(--r-screen); }
.rule { display: block; width: var(--head-gap); margin-bottom: var(--title-lead); border-top: var(--hair) solid var(--rule); }   /* = Homes .intro .rule (the top gap comes from the .a-left gap) */
.a-air { display: grid; gap: var(--s-1); }
.a-air + .a-air { margin-top: var(--title-lead); }
.a-p1 { margin-top: var(--head-gap); }

@media (max-width: 900px) {
  .grid { grid-template-columns: minmax(0, 1fr); row-gap: 0; }
  .a-right { margin-top: var(--title-gap); }
  .a-photo { aspect-ratio: 4 / 3; }
  .a-info { margin-top: var(--head-gap); }
  .a-left, .a-right { grid-column: 1; }
  .a-right { padding-left: 0; border-left: 0; }
  /* mobile: airports block at the end of the section, not under the heading */
  .a-left { display: contents; }
  .a-info { order: 1; }
}
</style>
