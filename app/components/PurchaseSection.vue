<script setup lang="ts">
/* The purchase, handled locally. Heading on the left (columns 1–4), 3 : 4 portrait photo in the middle (5–8), both paragraphs on the right (9–12, lead, gap --title-lead); the three blocks vertically centred. On short screens the photo height ≤ viewport − 2 × --gap (cropped). ≤ 900 px stacked. More is a ground section (inside the accent band), so sec--flush-top: one --sec in between. */

/* Motion: the row opens as one event — photo, heading +.4 s, paragraphs +.2 s; ≤ 900 px each on its own trigger */
const title = ref<HTMLElement>(), photo = ref<HTMLElement>(), lead = ref<HTMLElement>(), body = ref<HTMLElement>()
useReveal(() => {
  const pic = photoUnit(photo.value!)
  if (matchMedia('(max-width: 900px)').matches) return [textUnit([title.value!]), textUnit([lead.value!, body.value!]), pic]
  return [groupUnit([pic, textUnit([title.value!, lead.value!, body.value!])], 400, photo.value!)]
})
</script>

<template>
  <section id="buying" class="buy sec sec--flush-top" aria-labelledby="buy-title">
    <div class="grid">
      <h2 ref="title" id="buy-title" class="title t-h2">The purchase, handled locally</h2>
      <figure ref="photo" class="photo r-tall"><img src="/images/content/buy-interior.webp" alt="A furnished living room with a view of the sea in a completed Memoshome apartment in Alanya" width="1086" height="1448" loading="lazy" decoding="async" /></figure>
      <div class="text">
        <p ref="lead" class="t-lead">Buying property in another country means documents, offices and formalities in a language you may not read. Memoshome handles them as part of every sale: it meets you in Alanya, arranges the viewings, and takes you through the paperwork until ownership is transferred into your name.</p>
        <p ref="body" class="t-body title-lead">We stay your point of contact throughout, so you have one person to call whatever the question. Once the purchase is done, Memoshome can furnish the home and take care of it, and that is where ownership begins.</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
figure { margin: 0; }
p { margin-block: 0; }
.title-lead { margin-top: var(--title-lead); }   /* restores the base.css value; the local p reset overrode it */
.grid { display: grid; grid-template-columns: repeat(var(--cols), minmax(0, 1fr)); column-gap: var(--gutter); align-items: center; }
.title { grid-column: 1 / 5; }
.photo { grid-column: 5 / 9; max-height: calc(100svh - 2 * var(--gap)); }
.photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
.text { grid-column: 9 / 13; }

@media (max-width: 900px) {
  .grid { grid-template-columns: minmax(0, 1fr); row-gap: 0; }   /* base.css .grid row-gap would add to the margins (32 px) */
  .title, .photo, .text { grid-column: 1; }
  /* mobile order heading → paragraphs → photo: heading and lead together, the photo closes the section */
  .text { margin-top: var(--title-gap); }
  .photo { order: 1; margin-top: var(--head-gap); max-height: none; }
}
</style>
