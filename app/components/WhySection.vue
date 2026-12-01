<script setup lang="ts">
/* 2. Why Memoshome (copy uuendatud 2026-11-24) —uus paigutus kasutaja Photoshopi kavandi järgi (2026-11-22), asendas demo G „Pealkiri üle".
   Suur püstfoto 3 : 4 veergudes 1–4; pealkiri + tekst veergudes 5–10 (vasak serv = Coasti / Homesi püstjoone
   järgne telg: 5. veerg + --gutter); väike ruutfoto 1 : 1 veergudes 11–12.
   Pealkiri + tekst üks plokk (vahe --head-gap), teksti ja väikese foto alaserv = suure foto alaserv. Suur foto hoiab
   3 : 4 kaadrit (align-self: end); kui tekst on fotost kõrgem, ulatub tekst foto ülaservast kõrgemale (kasutaja 2026-11-30,
   demo why-width B: kliendi pikem copy, tekstiplokk 5–10, enne 5–9 ja foto venis rea kõrguseni).
   Mõlemad fotod ajutised; kasutaja vahetab väikese foto teemaga sobiva vastu (nt ehitusplats). */
const lead = 'A home abroad should come with local support you can count on, from the day you buy to the years that follow.'
const body = [
  'Buying property in another country is about more than finding the right home. It is about knowing that someone is there to look after it, both before you move in – and long after.',
  'Memoshome takes responsibility throughout the entire journey. They develop and build their own residential projects, sell the properties and continue managing the residential complexes after completion. This means homeowners benefit from an established local team who knows the buildings, understands the details and is there when needed.',
  'Since 2000, Memoshome has completed 48 projects in and around Alanya. That experience brings something particularly valuable when buying abroad: continuity, local knowledge and support beyond the purchase itself.',
  "Maresol brings this experience closer to you, providing an international point of contact and a trusted connection to Memoshome's local team."
]

/* Faas 5 (MOTION.md, kinnitatud demo B 2026-11-23): suur foto · pealkiri + tekst · väike foto oma triggeril;
   väike foto liigub kerimisel kiiremini (ankur = ruudustik, keskel nihe 0 → alaservad ühel joonel). */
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
.title-lead { margin-top: var(--title-lead); }   /* base.css väärtus; kohalik p-nullimine kirjutas selle üle */
.why-grid { display: grid; grid-template-columns: repeat(var(--cols), minmax(0, 1fr)); column-gap: var(--gutter); }

.why-photo { grid-column: 1 / 5; grid-row: 1; align-self: end; position: relative; }   /* kõrgus = 3 : 4 vahekast, ei veni */
.why-ratio { display: block; }
.why-photo img { position: absolute; inset: 0; }

/* pealkiri + tekst üks plokk, joondatud foto alaserva; vaba ruum jääb pealkirja kohale (kasutaja 2026-11-22).
   Vahe pealkiri → oma lõik = --title-lead nagu Homes'is (kasutaja 2026-11-24; enne --head-gap) */
.why-main { grid-column: 5 / 11; grid-row: 1; padding-left: var(--gutter); display: flex; flex-direction: column; justify-content: flex-end; gap: var(--title-lead); }

.why-small { grid-column: 11 / 13; grid-row: 1; align-self: end; aspect-ratio: 1; }
/* kerimisnihe (useDrift, 2D translate murdosa-pikslites): oma kiht, muidu joonistati foto igal kaadril ümber ja
   vana asukoha servadesse jäid rõhtsad jutid (kasutaja 2026-11-23). Sama tingimus mis useDrift-il. */
@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
  .why-small { will-change: translate; }
}

/* Telefon ja kitsas tahvel: pealkiri, foto ja tekst üksteise all; dekoratiivne väike foto on peidus. */
@media (max-width: 900px) {
  .why-grid { grid-template-columns: minmax(0, 1fr); }
  .why-photo { margin-top: var(--title-gap); }   /* pealkiri → foto: ühine mobiilivahe */
  .why-text { margin-top: var(--head-gap); }
  .why-photo, .why-main { grid-column: 1; grid-row: auto; }
  .why-main { display: contents; }
  .why-main h2 { order: -1; }
  /* suur foto täislaiuses 4 : 3: hero jääb mobiili püstkaadriks, järgmine sektsioon on kompaktsem */
  .why-ratio { aspect-ratio: 4 / 3; }
  .why-small { display: none; }
}
</style>
