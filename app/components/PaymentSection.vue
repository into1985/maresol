<script setup lang="ts">
/* Faas 2.5b „Half now, half over five years" (kliendi soov 2026-12-01, demo payment-example C „Rahavoog", klient kinnitas 2026-12-02).
   Buying sektsiooni jätk: üks arvutusnäide (Valentino VIP, korter B31). Pealkiri + lead + nupp vasakul (1–5), lai foto 16 : 10
   paremal (7–12; mobiilis 4 : 3), all viis sammu üle kogu laiuse (peenjoon üleval, viimasel ink), märkus all. ≤ 900 px üksteise all.
   Arvud Glennilt; kinnitamata: nimi „Valentino VIP", „selected new developments", üüritulu enne kulusid.
   Faas 5: rida (foto + pealkirjaplokk) nagu Purchase'is, sammud vasakult paremale, märkus oma triggeril. */
const lead = 'On selected new Memoshome developments, you can pay half when you buy and the rest in instalments. At Valentino VIP, that means five years, interest-free.'
const steps = [
  { k: 'Purchase price', v: '€330,000', d: 'Apartment B31 at Valentino VIP' },
  { k: 'On purchase', v: '€165,000', d: 'Half, paid when you buy' },
  { k: 'Each year, for five years', v: '€33,000', d: '€2,750 a month, interest-free' },
  { k: 'From letting, each year', v: '€28,800', d: '€160 a night × 180 nights in the high season' },
  { k: 'Covered by letting', v: '87%*', d: 'You add €4,200 a year, about €350 a month' },
]
const note = '* Example based on Apartment B31 at Valentino VIP. Financing is shown interest-free with no additional fees. Rental income is an estimate before cleaning, management, utilities and taxes, and assumes the apartment is let for all 180 nights. Actual terms, rental income and availability vary by property.'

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
        <h2 id="pay-title" class="t-h2">Half now, half over five years</h2>
        <p class="t-lead title-lead">{{ lead }}</p>
        <button class="btn btn--line btn--arrow t-button cta" type="button" data-enquire><span class="btn-t">Ask about payment plans<span class="btn-a" aria-hidden="true">→</span></span></button>
      </div>
      <figure ref="photo" class="photo pay-photo"><img src="/images/content/purchase.webp" alt="Valentino VIP, a Memoshome residential project in Alanya" width="1586" height="992" loading="lazy" decoding="async" /></figure>
      <ol ref="flow" class="flow" role="list">
        <li v-for="(s, i) in steps" :key="s.k" class="step" :class="{ 'step--end': i === steps.length - 1 }">
          <p class="t-label is-soft">{{ s.k }}</p>
          <p class="t-h3 step-v">{{ s.v }}</p>
          <p class="t-body is-soft step-d">{{ s.d }}</p>
        </li>
      </ol>
      <p ref="fine" class="t-note is-soft fine">{{ note }}</p>
    </div>
  </section>
</template>

<style scoped>
figure { margin: 0; }
p, ol { margin: 0; }
ol { padding: 0; list-style: none; }
.title-lead { margin-top: var(--title-lead); }   /* base.css väärtus; kohalik p-nullimine kirjutas selle üle */
.grid { display: grid; grid-template-columns: repeat(var(--cols), minmax(0, 1fr)); column-gap: var(--gutter); }
.head { grid-column: 1 / 6; align-self: end; display: flex; flex-direction: column; align-items: flex-start; }
.cta { margin-top: var(--head-gap); }
.pay-photo { grid-column: 7 / 13; aspect-ratio: var(--r-screen); }   /* desktop 16 : 10, mobiil 4 : 3 (kasutaja 2026-12-02) */
.pay-photo img { display: block; }
.flow { grid-column: 1 / 13; margin-top: var(--head-gap); display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); column-gap: var(--gutter); }
.step { padding-top: var(--gap); border-top: var(--hair) solid var(--rule); }
.step--end { border-top-color: var(--ink); }
.step-v, .step-d { margin-top: var(--title-text); }
.fine { grid-column: 1 / 13; margin-top: var(--head-gap); max-width: var(--measure); }

@media (max-width: 900px) {
  .grid { grid-template-columns: minmax(0, 1fr); row-gap: 0; }   /* base.css .grid row-gap liitus margin'iga */
  .head, .pay-photo, .flow, .fine { grid-column: 1; }
  .head > .t-lead { margin-top: var(--title-gap); }   /* pealkiri → lead: ühine mobiilivahe */
  .pay-photo { margin-top: var(--head-gap); aspect-ratio: 4 / 3; }
  .flow { grid-template-columns: minmax(0, 1fr); row-gap: var(--gap); }
}
</style>
