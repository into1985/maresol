<script setup lang="ts">
/* More homes on Maresol: content-width --accent band with the line t-display + outline button in the light tone, a barely visible logo mark bottom right (the edge crops it). Height from content, --sec inside; ≤ 900 px edge to edge. Small button label on accent ~3.6 : 1. Ground-tone section: sec--flush-top (Homes gives the --sec), Buying is sec--flush-top too. */
const url = 'https://maresol.eu/properties'
const t = useCopy()

/* Motion: band and mark stay put (a colour field is not a photo, the mask reveal belongs to photos). Only the content moves: line, button +0.2 s (the page's text reveal). */
const title = ref<HTMLElement>(), btn = ref<HTMLElement>()
useReveal(() => [textUnit([title.value!, btn.value!])])
</script>

<template>
  <section id="more" class="mr sec sec--flush-top" aria-labelledby="more-title">
    <div class="d" data-dark>
      <svg class="d-mark" viewBox="0 0 382 222" aria-hidden="true" focusable="false"><use href="/assets/maresol-mark.svg#m" /></svg>
      <div class="d-text">
        <h2 ref="title" id="more-title" class="t-display">{{ t.more.title }}</h2>
        <a ref="btn" class="btn btn--line btn--arrow t-button" :href="url" target="_blank" rel="noopener noreferrer"><span class="btn-t">{{ t.more.cta }}<span class="btn-a" aria-hidden="true">→</span></span></a>
      </div>
    </div>
  </section>
</template>

<style scoped>
h2 { margin-block: 0; }

.d { position: relative; overflow: clip; display: flex; align-items: center; justify-content: center; background: var(--accent); color: var(--on-accent); padding: var(--sec) var(--gutter); }
.d-mark { position: absolute; right: 0; bottom: 0; height: var(--mark-h); width: auto; aspect-ratio: 382 / 222; translate: var(--mark-shift) var(--mark-shift); color: var(--mark-on-accent); }
.d-text { position: relative; display: flex; flex-direction: column; align-items: center; text-align: center; }
.d-text .btn { margin-top: calc(2 * var(--title-lead)); }   /* same gap as hero lead → Enquire */
.d .btn--line { color: var(--on-accent); }   /* hover: base.css .btn--arrow motion; the colour stays (this scoped rule beats .btn--arrow:hover) */

@media (max-width: 900px) {
  .d { margin-inline: calc(-1 * var(--pad-x)); padding-inline: var(--pad-x); }
}
</style>
