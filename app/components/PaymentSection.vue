<script setup lang="ts">
/* Half now, half over five years: one worked example (Valentino VIP, apartment B31) continuing Buying. Heading + lead + button on the left (1–5), wide 16 : 10 photo on the right (7–12; 4 : 3 on mobile), five steps across the full width below (hairline on top, ink on the last), the note at the end. ≤ 900 px stacked. Motion: the row (photo + heading block) as in Purchase, steps left to right, the note on its own trigger. */
const t = useCopy()

const head = ref<HTMLElement>(), photo = ref<HTMLElement>(), flow = ref<HTMLElement>(), fine = ref<HTMLElement>()
useReveal(() => {
  const pic = photoUnit(photo.value!)
  const text = textUnit([...head.value!.children] as HTMLElement[])
  const items = textUnit([...flow.value!.children] as HTMLElement[])
  const foot = textUnit([fine.value!])
  if (matchMedia('(max-width: 900px)').matches) return [text, pic, items, foot]
  return [groupUnit([pic, text], 400, photo.value!), items, foot]
})
</script>

<template>
  <section id="payment" class="pay sec sec--flush-top" aria-labelledby="pay-title">
    <div class="grid">
      <div ref="head" class="head">
        <h2 id="pay-title" class="t-h2">{{ t.pay.title }}</h2>
        <p class="t-lead title-lead">{{ t.pay.lead }}</p>
        <button class="btn btn--line btn--arrow t-button cta" type="button" data-enquire><span class="btn-t">{{ t.pay.cta }}<span class="btn-a" aria-hidden="true">→</span></span></button>
      </div>
      <figure ref="photo" class="photo pay-photo"><img src="/images/content/purchase.webp" :alt="t.pay.alt" width="1586" height="992" loading="lazy" decoding="async" /></figure>
      <ol ref="flow" class="flow" role="list">
        <li v-for="(s, i) in t.pay.steps" :key="i" class="step" :class="{ 'step--end': i === t.pay.steps.length - 1 }">
          <p class="t-label is-soft">{{ s.k }}</p>
          <p class="t-h3 step-v">{{ s.v }}</p>
          <p class="t-body is-soft step-d">{{ s.d }}</p>
        </li>
      </ol>
      <p ref="fine" class="t-note is-soft fine">{{ t.pay.note }}</p>
    </div>
  </section>
</template>

<style scoped>
figure { margin: 0; }
p, ol { margin: 0; }
ol { padding: 0; list-style: none; }
.title-lead { margin-top: var(--title-lead); }   /* restores the base.css value; the local p reset overrode it */
.grid { display: grid; grid-template-columns: repeat(var(--cols), minmax(0, 1fr)); column-gap: var(--gutter); }
.head { grid-column: 1 / 6; align-self: end; display: flex; flex-direction: column; align-items: flex-start; }
.cta { margin-top: var(--head-gap); }
.pay-photo { grid-column: 7 / 13; aspect-ratio: var(--r-screen); }   /* 16 : 10 on desktop, 4 : 3 on mobile */
.pay-photo img { display: block; }
.flow { grid-column: 1 / 13; margin-top: var(--head-gap); display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); column-gap: var(--gutter); }
.step { padding-top: var(--gap); border-top: var(--hair) solid var(--rule); }
.step--end { border-top-color: var(--ink); }
.step-v, .step-d { margin-top: var(--title-text); }
.fine { grid-column: 1 / 13; margin-top: var(--head-gap); max-width: var(--measure); }

@media (max-width: 900px) {
  .grid { grid-template-columns: minmax(0, 1fr); row-gap: 0; }   /* base.css .grid row-gap would add to the margins */
  .head, .pay-photo, .flow, .fine { grid-column: 1; }
  .head > .t-lead { margin-top: var(--title-gap); }
  .pay-photo { margin-top: var(--head-gap); aspect-ratio: 4 / 3; }
  .flow { grid-template-columns: minmax(0, 1fr); row-gap: var(--gap); }
}
</style>
