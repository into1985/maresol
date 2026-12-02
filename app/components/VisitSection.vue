<script setup lang="ts">
const t = useCopy()
/* Come and see Alanya for yourself: a pause between Ownership and Contact. Desktop: a content-width 16 : 10 photo (--r-screen), its height shrinks with the width. The line sits top left over the sky (the photo's only calm area), t-display (the hero role, page start ↔ end), on two lines; a soft top scrim on desktop for contrast, none on the portrait crop. Portrait screens and ≤ 900 px: edge to edge 100svh with the portrait crop (sky on top). When replacing the photo, the top-left area must stay calm. */

/* Motion: the photo stays put — a full-width pause, not a column photo (same rule as the More band). Only the line reveals (with its scrim, the h2 ::before). */
const title = ref<HTMLElement>()
useReveal(() => [textUnit([title.value!])])
</script>

<template>
  <section id="visit" class="visit" aria-labelledby="visit-title">
    <div class="visit-frame">
      <picture class="visit-photo photo">
        <source media="(orientation: portrait)" srcset="/images/content/visit-alanya-portrait.webp" width="941" height="1672" />
        <img src="/images/content/visit-alanya.webp" :alt="t.visit.alt" width="1586" height="992" loading="lazy" decoding="async" />
      </picture>
      <h2 ref="title" id="visit-title" class="visit-title t-display"><span class="ln">{{ t.visit.lines[0] }}</span> <span class="ln">{{ t.visit.lines[1] }}</span></h2>
    </div>
  </section>
</template>

<style scoped>
h2 { margin: 0; }
/* the photo's bottom --sec reaches into the contact surface band: the band starts --sec above the photo bottom, then --sec more down to the contact → an even rhythm. The page ends on the hero's surface. */
.visit { padding-inline: var(--pad-x); color: var(--on-photo); background: linear-gradient(to bottom, transparent calc(100% - var(--sec)), var(--surface) 0); }
.visit-frame { position: relative; aspect-ratio: var(--r-screen); overflow: clip; }
.visit-photo { position: absolute; inset: 0; display: block; }
.visit-photo img { width: 100%; height: 100%; object-fit: cover; object-position: 70% center; display: block; }
.visit-title { position: relative; z-index: var(--z-content); padding: var(--head-gap); }
.visit-title .ln { display: block; }
/* the landscape sky under the text is ~2.7 : 1 → a soft matte black scrim anchored to the text, full width, fading out downwards */
.visit-title::before { content: ''; position: absolute; inset: 0 0 calc(-1 * var(--sec)) 0; z-index: -1; background: linear-gradient(to bottom, var(--scrim-mid), var(--scrim-end)); }

/* portrait screens and ≤ 900 px: edge to edge, screen height, portrait crop */
@media (max-width: 900px), (orientation: portrait) {
  .visit { padding-inline: 0; }
  .visit-frame { aspect-ratio: auto; min-height: 100svh; }
  .visit-photo img { object-position: center; }
  .visit-title { padding: var(--frame-y) var(--pad-x); }
  .visit-title::before { display: none; }   /* the portrait sky is darker: ~4.4 : 1 without a scrim */
}
</style>
