<script setup lang="ts">
/* Start with a conversation. Three columns: heading t-h2 + line t-lead (1–5) | 3 : 4 photo (6–9) | signature (10–12): name t-h3, role, phone + email, filled Enquire. Text and signature vertically centred to the photo. Footer: SiteFooter.vue. */

/* Motion: the row opens as one event like Purchase — portrait, heading +.4 s, line +.2 s, signature as a block +.2 s. Footer static (last line of the page). ≤ 900 px heading + line, photo, signature, each on its own trigger. */
const title = ref<HTMLElement>(), lead = ref<HTMLElement>(), photo = ref<HTMLElement>(), sign = ref<HTMLElement>()
useReveal(() => {
  const pic = photoUnit(photo.value!)
  if (matchMedia('(max-width: 900px)').matches) return [textUnit([title.value!, lead.value!]), pic, textUnit([sign.value!])]
  return [groupUnit([pic, textUnit([title.value!, lead.value!, sign.value!])], 400, photo.value!)]
})
</script>

<template>
  <section id="contact" class="contact" aria-labelledby="contact-title">
    <div class="sec body">
      <div class="grid">
        <div class="text">
          <h2 ref="title" id="contact-title" class="t-h2">Start with a conversation</h2>
          <p ref="lead" class="t-lead title-lead note">Every home is different, and so is what people want from one. If you are thinking about Alanya, I am happy to talk it through, whether you already have something in mind or are just starting to look.</p>
        </div>
        <figure ref="photo" class="portrait photo r-tall"><img src="/images/content/glenn.webp" alt="Glenn Spydslaug, real estate agent at Maresol" width="1122" height="1402" loading="lazy" decoding="async" /></figure>
        <div ref="sign" class="sign">
          <p class="t-h3">Glenn Spydslaug</p>
          <p class="t-body is-soft role">Real estate agent</p>
          <p class="reach title-lead">
            <a class="t-body u-link" href="tel:+4745818574"><span>+47 458 18 574</span></a>
            <a class="t-body u-link u-link--icon" href="https://wa.me/4745818574" target="_blank" rel="noopener noreferrer"><span>Message on WhatsApp</span><WaIcon /></a>
            <a class="t-body u-link" href="mailto:contact@maresol.eu"><span>contact@maresol.eu</span></a>
          </p>
          <button class="btn btn--solid t-button" type="button" data-enquire>Enquire</button>
        </div>
      </div>
    </div>
    <SiteFooter />
  </section>
</template>

<style scoped>
figure { margin: 0; }
p, h2 { margin-block: 0; }
.title-lead { margin-top: var(--title-lead); }   /* restores the base.css value; the local p reset overrode it */
a { color: inherit; }
.contact { background: var(--surface); }   /* continues the band that starts under the Visit photo; the footer sits on the same surface */
.grid { display: grid; grid-template-columns: repeat(var(--cols), minmax(0, 1fr)); column-gap: var(--gutter); }
.photo img { width: 100%; height: 100%; object-fit: cover; display: block; }

.body { padding-bottom: var(--head-gap); }
.note { max-width: var(--measure-lead); }
.text { grid-column: 1 / 6; align-self: center; }
.portrait { grid-column: 6 / 10; }
.sign { grid-column: 10 / 13; align-self: center; }
.role { margin-top: var(--s-1); }
.reach { display: flex; flex-direction: column; align-items: flex-start; }
.sign .btn { margin-top: var(--head-gap); }


@media (max-width: 900px) {
  .grid { grid-template-columns: minmax(0, 1fr); }
  .text, .portrait, .sign { grid-column: 1; }
  .text > .note { margin-top: var(--title-gap); }
  /* phone: photo between the heading + line and the agent's name */
  .portrait { width: 60%; margin-top: var(--head-gap); }
  .sign { margin-top: var(--head-gap); }
}
</style>
