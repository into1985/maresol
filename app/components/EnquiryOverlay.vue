<script setup lang="ts">
import { COPY } from '~/data/copy'
/* Enquiry overlay. Centred card over a dimmed, blurred page (header included). Focus goes to the card (not a field); Esc or a click on the dim closes it, scrolling is locked, focus returns to the opener. X on the heading row and fixed; spellcheck off, autofill background removed; the message field grows only into free space (2 rows minimum). Sending: POST /api/enquiry → Resend (server/api/enquiry.post.ts); “Sending…” while busy, an error above the button, the thanks view only after success. Hidden honeypot field “company”. First field “What are you looking for?” (optional): custom list with a mouse, native select on touch. ≤ 820 px tall: tighter spacing. ≤ 700 px wide: full screen, photo above the form. Openers: every [data-enquire] button on the page. */
const open = ref(false)
const sent = ref(false)
const f = reactive({ intent: '', name: '', contact: '', message: '', company: '' })
const busy = ref(false)
const failed = ref(false)
/* the value sent is always the English option, so the email to Maresol reads the same from both languages */
const intents = COPY.en.form.intents
const t = useCopy()
const lang = useLang()
const label = (o: string) => t.value.form.intents[intents.indexOf(o)] ?? o
const err = reactive({ name: '', contact: '' })
const sheet = ref<HTMLElement | null>(null)
/* intent list: custom (page style) with a mouse, native select on touch */
const fine = ref(false), lo = ref(false), ai = ref(0)
const lb = ref<HTMLElement | null>(null), pickEl = ref<HTMLElement | null>(null), pickBtn = ref<HTMLElement | null>(null)
const openList = () => { lo.value = true; ai.value = Math.max(0, intents.indexOf(f.intent)); nextTick(() => lb.value?.focus()) }
const closeList = (focus = true) => { lo.value = false; if (focus) pickBtn.value?.focus() }
const choose = (i: number) => { f.intent = intents[i]; closeList() }
const btnKey = (e: KeyboardEvent) => { if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) { e.preventDefault(); openList() } }
const listKey = (e: KeyboardEvent) => {
  const n = intents.length
  if (e.key === 'ArrowDown') { e.preventDefault(); ai.value = Math.min(n - 1, ai.value + 1) }
  else if (e.key === 'ArrowUp') { e.preventDefault(); ai.value = Math.max(0, ai.value - 1) }
  else if (e.key === 'Home') { e.preventDefault(); ai.value = 0 }
  else if (e.key === 'End') { e.preventDefault(); ai.value = n - 1 }
  else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(ai.value) }
  else if (e.key === 'Escape') { e.stopPropagation(); closeList() }   /* Esc closes only the list, not the form */
  else if (e.key === 'Tab') closeList(false)
}
const scroller = ref<HTMLElement | null>(null)
const msg = ref<HTMLTextAreaElement | null>(null)
let opener: HTMLElement | null = null

const fit = () => {
  const ta = msg.value, sc = scroller.value
  if (!ta || !sc) return
  ta.style.height = ''
  const floor = ta.getBoundingClientRect().height        /* rows="2" */
  ta.style.height = 'auto'
  let h = Math.max(ta.scrollHeight, floor)
  ta.style.height = h + 'px'
  const over = sc.scrollHeight - sc.clientHeight
  if (over > 0) { h = Math.max(floor, h - over); ta.style.height = Math.floor(h) + 'px' }
}
const setOpen = (v: boolean, from?: HTMLElement | null) => {
  open.value = v
  lo.value = false
  document.documentElement.style.overflow = v ? 'hidden' : ''
  if (v) {
    /* opened from the menu: the opener is inert when the overlay closes → focus the menu button */
    const menu = from?.closest<HTMLElement>('[role="dialog"][id]')
    opener = (menu && document.querySelector<HTMLElement>(`[aria-controls="${menu.id}"]`)) || from || null
    nextTick(() => { sheet.value?.focus(); fit() })
  }
  else {
    opener?.focus()
    setTimeout(() => { if (!open.value) { sent.value = false; failed.value = false; Object.assign(f, { intent: '', name: '', contact: '', message: '', company: '' }); Object.assign(err, { name: '', contact: '' }) } }, 300)
  }
}
const validContact = (s: string) => /^\S+@\S+\.\S+$/.test(s.trim()) || s.replace(/\D/g, '').length >= 7
const send = async () => {
  if (busy.value) return
  const T = t.value.form
  err.name = f.name.trim() ? '' : T.errName
  err.contact = !f.contact.trim() ? T.errContactEmpty : validContact(f.contact) ? '' : T.errContactBad
  failed.value = false
  nextTick(fit)
  if (err.name || err.contact) return
  busy.value = true
  try {
    await $fetch('/api/enquiry', { method: 'POST', body: { ...f, lang: lang.value } })
    sent.value = true
  }
  catch { failed.value = true; nextTick(fit) }
  finally { busy.value = false }
}
const onKey = (e: KeyboardEvent) => {
  if (!open.value) return
  if (e.key === 'Escape') setOpen(false)
  if (e.key === 'Tab' && sheet.value) {   /* keep focus inside the dialog */
    const els = [...sheet.value.querySelectorAll<HTMLElement>('a[href], button, input, select, textarea')].filter(el => el.offsetParent)
    const first = els[0], last = els[els.length - 1]
    if (e.shiftKey && (document.activeElement === first || document.activeElement === sheet.value)) { e.preventDefault(); last?.focus() }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus() }
  }
}
const onClick = (e: MouseEvent) => {
  if (lo.value && !pickEl.value?.contains(e.target as Node)) closeList(false)
  const b = (e.target as HTMLElement).closest<HTMLElement>('[data-enquire]')
  if (b) setOpen(true, b)
}
const onResize = () => { if (open.value) fit() }
onMounted(() => {
  fine.value = matchMedia('(hover: hover) and (pointer: fine)').matches
  window.addEventListener('keydown', onKey); document.addEventListener('click', onClick); window.addEventListener('resize', onResize)
})
onBeforeUnmount(() => { window.removeEventListener('keydown', onKey); document.removeEventListener('click', onClick); window.removeEventListener('resize', onResize); document.documentElement.style.overflow = '' })
</script>

<template>
  <div class="q" :class="{ 'is-open': open }">
    <div class="dim" @click="setOpen(false)" />

    <div ref="sheet" class="sheet" :style="{ '--e': (err.name ? 1 : 0) + (err.contact ? 1 : 0) }" role="dialog" aria-modal="true" aria-labelledby="enq-title" tabindex="-1" :inert="!open">
      <figure class="pic photo"><img src="/images/content/enquire.webp" alt="" width="1586" height="992" decoding="async" fetchpriority="low" /></figure>
      <div class="top">
        <h2 id="enq-title" class="t-h2">{{ t.form.title }}</h2>
        <button class="close" type="button" :aria-label="t.form.close" @click="setOpen(false)">
          <svg viewBox="0 0 22 22" aria-hidden="true"><path d="M4 4 18 18M18 4 4 18" /></svg>
        </button>
      </div>

      <div ref="scroller" class="scroll">
        <form v-if="!sent" class="form" novalidate @submit.prevent="send">
          <div class="field">
            <label id="enq-intent-l" class="t-label" for="enq-intent">{{ t.form.intentLabel }}</label>
            <span ref="pickEl" class="pick" :class="{ 'is-open': lo }">
              <!-- touch: browser / system picker; “Choose one” only on the field, not in the list -->
              <select v-if="!fine" id="enq-intent" v-model="f.intent" class="t-body" name="intent" :class="{ 'is-empty': !f.intent }">
                <option value="" disabled hidden>{{ t.form.choose }}</option>
                <option v-for="o in intents" :key="o" :value="o">{{ label(o) }}</option>
              </select>
              <!-- mouse: custom list in page style -->
              <template v-else>
                <button id="enq-intent" ref="pickBtn" type="button" class="pick-btn t-body" :class="{ 'is-empty': !f.intent }" aria-haspopup="listbox" :aria-expanded="lo" aria-labelledby="enq-intent-l enq-intent" @click="lo ? closeList() : openList()" @keydown="btnKey">{{ f.intent ? label(f.intent) : t.form.choose }}</button>
                <ul ref="lb" class="pick-list" :class="{ 'is-on': lo }" role="listbox" tabindex="-1" aria-labelledby="enq-intent-l" :aria-activedescendant="lo ? `enq-o${ai}` : undefined" @keydown="listKey">
                  <li v-for="(o, i) in intents" :id="`enq-o${i}`" :key="o" class="t-body" role="option" :aria-selected="f.intent === o" :class="{ 'is-active': ai === i }" @mousemove="ai = i" @click="choose(i)">{{ label(o) }}</li>
                </ul>
              </template>
              <svg class="chev" viewBox="0 0 12 8" aria-hidden="true"><path :d="lo ? 'M1 6.5 6 1.5 11 6.5' : 'M1 1.5 6 6.5 11 1.5'" /></svg>
            </span>
          </div>
          <div class="field" :class="{ 'is-error': err.name }">
            <label class="t-label" for="enq-name">{{ t.form.name }}</label>
            <input id="enq-name" v-model="f.name" class="t-body" type="text" name="name" autocomplete="name" spellcheck="false" :aria-invalid="err.name ? 'true' : undefined" :aria-describedby="err.name ? 'enq-name-err' : undefined" @input="err.name = ''">
            <p v-if="err.name" id="enq-name-err" class="err t-note">{{ err.name }}</p>
          </div>
          <div class="field" :class="{ 'is-error': err.contact }">
            <label class="t-label" for="enq-contact">{{ t.form.contact }}</label>
            <input id="enq-contact" v-model="f.contact" class="t-body" type="text" name="contact" autocomplete="email" spellcheck="false" :aria-invalid="err.contact ? 'true' : undefined" :aria-describedby="err.contact ? 'enq-contact-err' : undefined" @input="err.contact = ''">
            <p v-if="err.contact" id="enq-contact-err" class="err t-note">{{ err.contact }}</p>
          </div>
          <div class="field">
            <label class="t-label" for="enq-msg">{{ t.form.message }}</label>
            <textarea id="enq-msg" ref="msg" v-model="f.message" class="t-body" name="message" rows="2" spellcheck="false" @input="fit" />
          </div>
          <!-- honeypot for bots: invisible to people and unreachable by keyboard -->
          <div class="trap" aria-hidden="true"><label for="enq-company">Company</label><input id="enq-company" v-model="f.company" type="text" name="company" tabindex="-1" autocomplete="off"></div>
          <p v-if="failed" class="err t-note" role="alert">{{ t.form.failed }} <a href="mailto:contact@maresol.eu">contact@maresol.eu</a>.</p>
          <div class="send">
            <p class="notice t-note is-soft">{{ t.form.notice }} <NuxtLink :to="langPath(lang, '/privacy-policy')" @click="setOpen(false)">{{ t.form.policy }}</NuxtLink></p>
            <button class="btn btn--solid t-button" type="submit" :disabled="busy" :aria-busy="busy">{{ busy ? t.form.sending : t.form.send }}</button>
          </div>
        </form>
        <p v-else class="thanks t-h3" role="status">{{ t.form.thanks }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
p, figure, h2 { margin: 0; }
.pic { display: none; }   /* ≤ 700 px only */
a { color: inherit; }

/* ---------- dim over the whole page (header included) ---------- */
.dim {
  position: fixed; inset: 0; z-index: var(--z-overlay);
  opacity: 0; visibility: hidden; transition: opacity var(--dur-out) var(--ease-ui), visibility 0s linear var(--dur-out);   /* closing uses --dur-out */
}
.dim { background: var(--dim); backdrop-filter: blur(var(--blur)); -webkit-backdrop-filter: blur(var(--blur)); }
.is-open .dim { opacity: 1; visibility: visible; transition: opacity var(--dur-ui) var(--ease-ui), visibility 0s linear; }

/* ---------- card / panel ---------- */
.sheet {
  position: fixed; inset: 0; margin: auto; height: fit-content; z-index: calc(var(--z-overlay) + 1);
  display: flex; flex-direction: column;
  width: min(100% - 2 * var(--edge), var(--sheet-w)); max-height: calc(100svh - 2 * var(--gap));
  padding: var(--head-gap);
  background: var(--ground); color: var(--ink);
  opacity: 0; visibility: hidden; translate: 0 var(--ov-rise);
  transition: opacity var(--dur-out) var(--ease-ui), visibility 0s linear var(--dur-out), translate 0s linear var(--dur-out);
}
.sheet:focus { outline: none; }
.is-open .sheet { opacity: 1; visibility: visible; translate: none; transition: opacity var(--dur-in) var(--ease-ui), visibility 0s linear, translate var(--dur-in) var(--ease-ui); }   /* motion: the card rises, closing only fades */
/* heading and X on one row; X stays put when the content scrolls */
.top { display: flex; justify-content: space-between; align-items: center; gap: var(--gutter); }
.close { display: inline-flex; align-items: center; justify-content: center; min-width: var(--hit); min-height: var(--hit); margin-right: calc(-1 * var(--s-3)); }
.close svg { width: var(--icon); height: var(--icon); fill: none; stroke: currentColor; stroke-width: 1.5; }
.scroll { flex: 1; min-height: 0; overflow: auto; display: flex; flex-direction: column; margin-top: var(--head-gap); }

/* ---------- form ---------- */
.form { display: flex; flex-direction: column; gap: var(--gap); }
.field { display: flex; flex-direction: column; }
.field label { color: var(--soft); }
.field input, .field textarea, .field select {
  width: 100%; margin-top: var(--s-2); padding: var(--s-2) 0;
  border: 0; border-bottom: var(--hair) solid var(--rule); border-radius: 0;
  background: none; color: var(--ink); outline: none; resize: none;
  transition: border-color var(--dur-ui) var(--ease-ui);
}
.field input:focus, .field textarea:focus, .field select:focus, .is-error input { border-bottom-color: var(--ink); }
.field textarea { display: block; overflow: auto; }
/* select: native (system picker on phones), shaped like the other fields */
.pick { position: relative; display: block; }
.field select { appearance: none; -webkit-appearance: none; padding-right: calc(var(--icon) + var(--s-2)); cursor: pointer; }
.field select.is-empty, .pick-btn.is-empty { color: var(--soft); }
.pick-btn {
  display: block; width: 100%; margin-top: var(--s-2); padding: var(--s-2) calc(var(--icon) + var(--s-2)) var(--s-2) 0; text-align: left;
  border-bottom: var(--hair) solid var(--rule); color: var(--ink); cursor: pointer; transition: border-color var(--dur-ui) var(--ease-ui);
}
.pick-btn:focus { outline: none; }
.pick.is-open .pick-btn, .pick-btn:hover { border-bottom-color: var(--ink); }
/* list under the field: page surface + hairline like the contact card; active row surface, selected accent */
.pick-list {
  position: absolute; z-index: calc(var(--z-content) + 1); top: 100%; left: 0; right: 0; margin: 0; padding: var(--s-2) 0; list-style: none;
  background: var(--ground); border: var(--hair) solid var(--rule);
  opacity: 0; visibility: hidden; transition: opacity var(--dur-ui) var(--ease-ui), visibility 0s linear var(--dur-ui);
}
.pick-list.is-on { opacity: 1; visibility: visible; transition: opacity var(--dur-ui) var(--ease-ui), visibility 0s linear; }
.pick-list:focus { outline: none; }
.pick-list li { padding: var(--s-2) var(--s-3); cursor: pointer; transition: background-color var(--dur-line) var(--ease-ui), color var(--dur-line) var(--ease-ui); }
.pick-list li.is-active { background: var(--surface); }
.pick-list li[aria-selected="true"] { color: var(--accent); }
.field select option { color: var(--ink); }
.chev { position: absolute; right: 0; top: calc(50% + var(--s-2) / 2); translate: 0 -50%; width: var(--chev-w); height: var(--chev-h); fill: none; stroke: var(--ink); stroke-width: 1.5; pointer-events: none; }   /* centred in the field */
.err { margin-top: var(--s-2); color: var(--ink); }
.err a { color: inherit; }
.trap { position: absolute; left: -100vw; width: var(--hair); height: var(--hair); overflow: hidden; }   /* honeypot: off-screen, not display: none (some bots skip hidden fields) */
.send .btn:disabled { cursor: default; }
/* remove the browser autofill background (form background = ground) */
.field input:-webkit-autofill, .field input:-webkit-autofill:hover, .field input:-webkit-autofill:focus, .field textarea:-webkit-autofill {
  -webkit-text-fill-color: var(--ink); caret-color: var(--ink);
  -webkit-box-shadow: inset 0 0 0 1000px var(--ground); box-shadow: inset 0 0 0 1000px var(--ground);
  transition: background-color 9999s ease-in-out 0s;   /* lint-ok: stops the autofill background transition */
}
.send { display: flex; flex-direction: column; align-items: flex-start; gap: var(--s-4); margin-top: var(--title-lead); }   /* the notice is read before Send */
.send .btn { flex: none; }
.notice { margin: 0; max-width: var(--measure); }   /* notice, not a consent checkbox: the legal basis is the person's own request */
.notice a { color: inherit; text-decoration-color: var(--accent); text-underline-offset: .25em; transition: color var(--dur-ui) var(--ease-ui), text-decoration-color var(--dur-ui) var(--ease-ui); }
/* hover like the footer Privacy policy: the line fades without motion, the text turns accent */
@media (hover: hover) and (pointer: fine) { .notice a:hover { color: var(--accent); text-decoration-color: transparent; } }
.thanks { max-width: var(--measure-lead); }

/* ---------- small or short screen: no large gaps ---------- */
@media (max-height: 820px) {
  .sheet { padding: var(--gap); }
  .scroll { margin-top: var(--gap); }
  .send { margin-top: 0; gap: var(--s-3); }
  .form { gap: var(--form-gap-short); }   /* 1280 × 720 laptop: the form with errors fits */
}
@media (max-width: 700px) {
  .form { gap: var(--gap); }   /* phones: the photo gives way instead (--enq-form) */
  .sheet {
    inset: 0; margin: 0; width: auto; height: auto; max-height: none; translate: none;   /* full screen: a rise would reveal the page below */
    padding: 0 var(--edge) calc(var(--gap) + env(safe-area-inset-bottom));
  }
  /* photo edge to edge 16 : 10; lower on shorter screens, hidden on very short ones (the form never scrolls) */
  .pic { display: block; flex: none; margin-inline: calc(-1 * var(--edge)); height: min(var(--enq-pic-w), 100svh - var(--enq-form) - var(--e, 0) * var(--enq-err)); max-height: var(--enq-pic-max); overflow: hidden; transition: height var(--dur-ui) var(--ease-ui); }   /* error messages take space from the photo */
  .pic img { width: 100%; height: 100%; object-fit: cover; object-position: 60% 62%; }
  .top { padding-top: var(--enq-gap); }
  /* X in the same place and ring size as the page Menu; without a photo the ring blends into the page tone */
  .close {
    position: absolute; z-index: 1; margin: 0; border-radius: 50%; background: var(--ground);
    width: var(--menu-ring); height: var(--menu-ring); top: var(--bar-top); right: var(--bar-top);
  }
  .scroll { margin-top: var(--enq-gap); }
  .send { margin-top: 0; }
}
</style>
