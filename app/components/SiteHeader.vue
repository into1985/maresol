<script setup lang="ts">
/* Header + menu. Desktop (> 900 px): links on the left, the Maresol logo in the centre, EN / NO + Contact on the right (opens Glenn's card). On scroll (> 80 px) the bar hides and “Menu” stays in the corner; the logo returns only at the top of the page. ≤ 900 px: logo + “Menu”. Menu: full page, on the left a photo of the section the link leads to (changes on real mouse movement, at rest the active section's photo; as tall as the text block), on the right links → Glenn (name, contacts) → Enquire. Open: logo hidden, only X instead of Menu (aria-label Close), EN / NO on the same row on the left, scrolling locked, Esc closes, the active link in accent. A menu link jumps straight to its target and closes the menu. ≤ 900 px a full-page list without the photo. Enquire ([data-enquire]) opens EnquiryOverlay; the menu Enquire closes the menu first. NO is a placeholder. */
const t = useCopy()
const lang = useLang()
const page = usePage()
const home = computed(() => langPath(lang.value, '/'))
/* language switch: the same page in the other language, as a full page load (map, motion and kerning are measured for the new text) */
const langs = computed(() => (['en', 'no'] as const).map(l => ({ l, code: l.toUpperCase(), name: l === 'no' ? 'Norsk' : 'English', hreflang: l === 'no' ? 'nb' : 'en', href: langPath(l, page.value) })))
const base = [
  { id: 'memoshome', src: '/images/content/local-partner.webp' },
  { id: 'alanya', src: '/images/content/alanya-bay.webp' },
  { id: 'homes', src: '/images/content/maersol-residences.webp' },
  { id: 'buying', src: '/images/content/buy-home.webp' },
  { id: 'ownership', src: '/images/content/own-home.webp' },
]
const links = computed(() => base.map((l, i) => ({ ...l, label: t.value.nav.links[i]! })))
/* on subpages (e.g. /privacy-policy) section links point to the home page anchors */
const route = useRoute()
const hrefOf = (id: string) => (route.path === home.value ? '' : home.value) + '#' + id
/* logo → this site's home page; on the home page it scrolls to the top */
const toTop = () => { if (route.path === home.value) window.scrollTo(0, 0) }
const open = ref(false)
const scrolled = ref(false)
const active = ref('')
const preview = ref(0)

/* Contact card: the header “Contact” opens Glenn's card under the button. Closes with the same button, Esc, an outside click, scrolling (the bar hides) or opening the menu. Focus moves to the card and back to the button on close. */
const card = ref(false)
const trigger = ref<HTMLElement | null>(null)
const cardEl = ref<HTMLElement | null>(null)
const setCard = (v: boolean, refocus = true) => {
  if (card.value === v) return
  card.value = v
  if (v) nextTick(() => cardEl.value?.focus())
  else if (refocus) trigger.value?.focus()
}
const onDocClick = (e: MouseEvent) => {
  if (!card.value) return
  const t = e.target as Node
  if (cardEl.value?.contains(t) || trigger.value?.contains(t)) return
  setCard(false, false)
}

let raf = 0
/* Bar state. Desktop: visible at the top, hides on scroll down (DOWN px, Menu stays), returns on scroll up (UP px) with its own background. An anchor jump is not a scroll up: after a link the bar stays hidden. ≤ 900 px the bar never returns, only the Menu ring follows. */
const UP = 70, DOWN = 12
let lastY = 0, acc = 0, jump = 0
const back = ref(false)
const onHero = ref(false)
const headEl = ref<HTMLElement | null>(null)
const onJump = () => { jump = performance.now() + 400 }
const near: Record<string, string> = { oba: 'alanya', more: 'homes', visit: '', contact: '' }   /* sections without their own link */
const check = () => {
  raf = 0
  const y = Math.max(0, window.scrollY), dy = y - lastY
  lastY = y
  /* bar height and the hero tone behind it depend only on scroll (like sticky): no jump into the real bar */
  const heroB = Math.max(0, document.querySelector('.hero')?.getBoundingClientRect().bottom ?? 0)
  headEl.value?.style.setProperty('--y', `${y}px`)
  headEl.value?.style.setProperty('--hero-b', `${heroB}px`)
  if (y <= 2) { scrolled.value = false; back.value = false; acc = 0 }
  else if (y <= 80) { if (scrolled.value) back.value = window.innerWidth > 900; scrolled.value = false; acc = 0 }
  else if (window.innerWidth <= 900 || performance.now() < jump) { scrolled.value = true; back.value = false; acc = 0 }
  else if (!open.value && dy) {
    acc = Math.sign(dy) === Math.sign(acc) ? acc + dy : dy
    if (acc <= -UP) { scrolled.value = false; back.value = true }
    else if (acc >= DOWN || !back.value) { scrolled.value = true; back.value = false }
  }
  if (scrolled.value) setCard(false, false)
  let cur = ''
  for (const e of document.querySelectorAll<HTMLElement>('main section[id]')) if (e.getBoundingClientRect().top <= window.innerHeight * .4) cur = near[e.id] ?? e.id
  active.value = cur
  /* “Menu” adapts to its background: a photo or a dark surface ([data-dark]) under the button centre → light text */
  const m = menuBtn.value?.getBoundingClientRect()
  if (open.value || !m || !m.width) { onDark.value = false; return }
  onHero.value = heroB > m.top + m.height / 2
  const under = document.elementsFromPoint(m.left + m.width / 2, m.top + m.height / 2).find(el => !el.closest('.site-nav'))
  onDark.value = !!under?.closest('.photo, [data-dark]')
}
const menuBtn = ref<HTMLElement | null>(null)
const onDark = ref(false)
const onScroll = () => { if (!raf) raf = requestAnimationFrame(check) }
const setOpen = (v: boolean) => {
  open.value = v
  if (v) setCard(false, false)
  document.documentElement.style.overflow = v ? 'hidden' : ''
  if (!v) onScroll()   /* on close (menu jumps too) the Menu colour follows the new background */
  if (v) { const i = links.value.findIndex(l => l.id === active.value); preview.value = i < 0 ? 0 : i }
}
const onKey = (e: KeyboardEvent) => {
  if (e.key !== 'Escape') return
  if (card.value) setCard(false)
  else if (open.value) setOpen(false)
}
/* the photo changes only on real mouse movement (not when a link moves under a still cursor) */
let last = { x: -1, y: -1 }
const hover = (i: number, e: PointerEvent) => {
  if (e.pointerType !== 'mouse' || (e.clientX === last.x && e.clientY === last.y)) return
  last = { x: e.clientX, y: e.clientY }
  preview.value = i
}
const go = () => { onJump(); setOpen(false) }
onMounted(() => { window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('keydown', onKey); document.addEventListener('click', onDocClick); window.addEventListener('hashchange', onJump); lastY = window.scrollY; scrolled.value = lastY > 80; check() })
onBeforeUnmount(() => { window.removeEventListener('scroll', onScroll); window.removeEventListener('keydown', onKey); document.removeEventListener('click', onDocClick); window.removeEventListener('hashchange', onJump); document.documentElement.style.overflow = ''; if (raf) cancelAnimationFrame(raf) })
</script>

<template>
  <div class="site-nav" :class="{ 'is-open': open, 'is-scrolled': scrolled, 'is-back': back, 'is-hero': onHero }">
    <header ref="headEl" class="site-header">
      <nav class="links" :aria-label="t.nav.sections">
        <a v-for="l in links" :key="l.id" class="t-label" :href="hrefOf(l.id)" @click="onJump" :aria-current="active === l.id ? 'true' : undefined"><RollText :text="l.label" /></a>
      </nav>
      <NuxtLink class="logo" :to="home" @click="toTop"><img src="/assets/maresol-logo-header.webp" alt="Maresol" width="213" height="176" /></NuxtLink>
      <div class="actions">
        <p class="lang t-label"><template v-for="(x, i) in langs" :key="x.l"><span v-if="i" aria-hidden="true"> / </span><a :href="x.href" :hreflang="x.hreflang" :lang="x.hreflang" :aria-label="x.name" :aria-current="lang === x.l ? 'true' : undefined"><RollText :text="x.code" /></a></template></p>
        <div class="contact">
          <button ref="trigger" type="button" class="trigger t-label" :aria-expanded="card" aria-controls="contact-card" @click="setCard(!card)"><RollText :text="t.nav.contact" /></button>
          <div id="contact-card" ref="cardEl" class="card" :class="{ 'is-on': card }" role="dialog" :aria-label="t.nav.contactCard" tabindex="-1" :inert="!card">
            <figure class="card-photo photo"><img src="/images/content/glenn.webp" alt="Glenn Spydslaug" width="1122" height="1402" loading="lazy" decoding="async" /></figure>
            <div class="card-body">
              <p class="t-h3">Glenn Spydslaug</p>
              <p class="t-body is-soft role">{{ t.nav.role }}</p>
              <p class="reach title-lead">
                <a class="t-body u-link" href="tel:+4745818574"><span>+47 458 18 574</span></a>
                <a class="t-body u-link u-link--icon" href="https://wa.me/4745818574" target="_blank" rel="noopener noreferrer"><span>{{ t.nav.whatsapp }}</span><WaIcon /></a>
                <a class="t-body u-link" href="mailto:contact@maresol.eu"><span>contact@maresol.eu</span></a>
              </p>
              <button class="send t-button u-link" type="button" data-enquire @click="setCard(false, false)"><span>{{ t.nav.sendEnquiry }}</span></button>
            </div>
          </div>
        </div>
      </div>
      <p class="open-lang lang t-label"><template v-for="(x, i) in langs" :key="x.l"><span v-if="i" aria-hidden="true"> / </span><a :href="x.href" :hreflang="x.hreflang" :lang="x.hreflang" :aria-label="x.name" :aria-current="lang === x.l ? 'true' : undefined"><RollText :text="x.code" /></a></template></p>
      <button ref="menuBtn" class="menu t-button" :class="{ 'on-dark': onDark && !open }" type="button" :aria-expanded="open" aria-controls="menu-panel" :aria-label="open ? t.nav.close : undefined" @click="setOpen(!open)">
        <RollText v-if="!open" :text="t.nav.menu" />
        <svg v-else class="x" viewBox="0 0 22 22" aria-hidden="true"><path d="M4 4 18 18M18 4 4 18" /></svg>
      </button>
    </header>

    <div id="menu-panel" class="panel" role="dialog" aria-modal="true" :aria-label="t.nav.menu" :inert="!open">
      <figure class="panel-photo photo" aria-hidden="true">
        <img v-for="(l, i) in links" :key="l.id" :src="l.src" alt="" width="1122" height="1402" loading="lazy" decoding="async" :class="{ 'is-on': preview === i }" />
      </figure>
      <div class="panel-body">
        <nav class="list" :aria-label="t.nav.sections">
          <a v-for="(l, i) in links" :key="l.id" class="t-menu" :href="hrefOf(l.id)" :aria-current="active === l.id ? 'true' : undefined" @click="go" @pointermove="hover(i, $event)">{{ l.label }}</a>
        </nav>
        <div class="foot">
          <div>
            <p class="t-h3">Glenn Spydslaug</p>
            <p class="reach title-lead">
              <a class="t-body u-link" href="tel:+4745818574"><span>+47 458 18 574</span></a>
              <a class="t-body u-link u-link--icon" href="https://wa.me/4745818574" target="_blank" rel="noopener noreferrer"><span>{{ t.nav.whatsapp }}</span><WaIcon /></a>
              <a class="t-body u-link" href="mailto:contact@maresol.eu"><span>contact@maresol.eu</span></a>
            </p>
          </div>
          <button class="btn btn--line btn--arrow t-button" type="button" data-enquire @click="setOpen(false)"><span class="btn-t">{{ t.nav.enquire }}<span class="btn-a" aria-hidden="true">→</span></span></button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
p, figure { margin: 0; }
a { color: inherit; }

/* ---------- Header: anchors to the hero frame edges (--edge), not the content container. Frame ≤ --hero-max like the hero (on large screens the opening view stays one composition) ---------- */
.site-header {
  position: fixed; inset-inline: 0; top: 0; z-index: var(--z-header);
  max-width: var(--hero-max); margin-inline: auto;
  /* scrolled: tighter; the last pixels at the page start move with the page */
  padding: calc(var(--bar-tight) + clamp(0px, var(--bar-top) - var(--bar-tight) - var(--y, 0px), var(--bar-top) - var(--bar-tight))) var(--edge);
  display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); align-items: center; column-gap: var(--gutter);
  pointer-events: none;   /* the bar's empty area does not block the page; the items stay clickable */
}
/* background of the returning bar: the page tone at full width, over the hero the hero tone exactly down to the hero bottom. One layer: with two fading layers the lighter page tone shone through over the hero */
.site-header::before {
  content: ''; position: absolute; z-index: -1; top: 0; left: 50%; width: 100vw; height: 100%; translate: -50% 0;
  background: linear-gradient(var(--surface) var(--hero-b, 0px), var(--ground) var(--hero-b, 0px));
  opacity: 0; transition: opacity var(--dur-ui) var(--ease-ui); pointer-events: none;
}
.is-back:not(.is-open) .site-header::before { opacity: 1; }
.is-open .site-header { z-index: var(--z-close); }
.site-header > * { grid-row: 1; pointer-events: auto; transition: opacity var(--dur-ui) var(--ease-ui), visibility 0s linear; }
.links { grid-column: 1; display: flex; gap: var(--nav-gap); }
.links a, .lang a { text-decoration: none; }
.logo { grid-column: 2; display: block; height: var(--bar-h); }
.logo img { height: 100%; width: auto; }
.actions { grid-column: 3; justify-self: end; display: flex; align-items: center; gap: var(--gutter); }
.lang { display: flex; gap: var(--s-2); color: var(--soft); }
.lang a[aria-current] { color: var(--ink); }
/* navbar hover: label roll (RollText) + the text eases to accent; no hover or pointer on the active link */
.links a, .lang a, .trigger, .menu { transition: color var(--dur-line) var(--ease-ui); }
.links a[aria-current], .lang a[aria-current] { cursor: default; }
@media (hover: hover) and (pointer: fine) { :is(.links a, .lang a, .trigger, .menu):not([aria-current]):hover { color: var(--accent); } }
/* contact: a text link like the left links; accent when open */
.contact { position: relative; }
.trigger { min-height: var(--hit); padding-inline: var(--s-2); margin-right: calc(-1 * var(--s-2)); color: var(--ink); }
.trigger[aria-expanded="true"] { color: var(--accent); }
/* card under the button, right edge = the button's right edge */
.card {
  position: absolute; top: calc(100% + var(--s-3)); right: 0;
  width: min(calc(100vw - 2 * var(--edge)), var(--card-w));
  display: grid; grid-template-columns: minmax(0, 2fr) minmax(0, 3fr); column-gap: var(--gap);
  padding: var(--gap); background: var(--ground); border: var(--hair) solid var(--rule);
  opacity: 0; visibility: hidden; pointer-events: none;
  transition: opacity var(--dur-ui) var(--ease-ui), visibility 0s linear var(--dur-ui);
}
.card.is-on { opacity: 1; visibility: visible; pointer-events: auto; transition: opacity var(--dur-ui) var(--ease-ui), visibility 0s linear; }
.card:focus { outline: none; }
.card-photo { aspect-ratio: var(--r-tall); }
.card-photo img { object-position: 50% 20%; }
.card-body { display: flex; flex-direction: column; align-items: flex-start; justify-content: center; }
.role { margin-top: var(--s-1); }
/* enquiry as a text action: the hero Enquire stays the only boxed button */
.send { margin-top: var(--head-gap); min-height: var(--hit); color: var(--ink); }   /* line and hover: base.css .u-link */
@media (hover: hover) and (pointer: fine) { .send:hover { color: var(--accent); } }   /* the scoped .send colour overrode .u-link:hover */
.menu { grid-column: 3; justify-self: end; display: inline-flex; opacity: 0; visibility: hidden; align-items: center; justify-content: center; min-height: var(--hit); min-width: var(--hit); padding-inline: var(--s-2); margin-right: calc(-1 * var(--s-2)); }
/* on a photo / the accent band: light; the hover stays light (accent would vanish on the photo), the roll gives the feedback */
.site-nav .menu.on-dark, .site-nav .menu.on-dark:hover { color: var(--on-accent); }
.x { width: var(--icon); height: var(--icon); fill: none; stroke: currentColor; stroke-width: 1.5; }
.links a[aria-current], .list a[aria-current] { color: var(--accent); }

/* scrolled: the bar hides, only Menu remains; Menu and Contact swap in sequence (the incoming one --dur-swap later) */
.is-scrolled .links, .is-scrolled .logo, .is-scrolled .actions { opacity: 0; visibility: hidden; pointer-events: none; transition: opacity var(--dur-ui) var(--ease-ui), visibility 0s linear var(--dur-ui); }
.is-scrolled .menu, .is-open .menu { opacity: 1; visibility: visible; transition: opacity var(--dur-ui) var(--ease-ui) var(--dur-swap), color var(--dur-line) var(--ease-ui), visibility 0s linear var(--dur-swap); }
.is-back .links, .is-back .logo, .is-back .actions { transition: opacity var(--dur-ui) var(--ease-ui) var(--dur-swap), visibility 0s linear var(--dur-swap); }
/* open menu: logo hidden, only X; EN / NO on the X row on the left */
.is-open .logo { opacity: 0; visibility: hidden; pointer-events: none; }
.open-lang { grid-column: 1; justify-self: start; min-height: var(--hit); align-items: center; display: none; }
.is-open .open-lang { display: flex; }

/* ---------- Menu: full page, fades in as a whole ---------- */
.panel {
  position: fixed; inset: 0; z-index: var(--z-overlay);
  background: var(--ground);
  display: grid; grid-template-columns: repeat(var(--cols), minmax(0, 1fr)); column-gap: var(--gutter); align-items: center; align-content: center;
  padding: calc(var(--bar-top) + var(--bar-h) + var(--gap)) var(--pad-x);   /* content starts below the X row and fits a short window */
  overflow: auto;
  opacity: 0; visibility: hidden; transition: opacity var(--dur-out) var(--ease-ui), visibility 0s linear var(--dur-out);
}
.is-open .panel { opacity: 1; visibility: visible; transition: opacity var(--dur-in) var(--ease-ui), visibility 0s linear; }
/* motion: the photo and the link block rise together (not link by link); closing only fades, the rise resets after that */
.panel-photo, .panel-body { translate: 0 var(--ov-rise); transition: translate 0s linear var(--dur-out); }
.is-open .panel-photo, .is-open .panel-body { translate: none; transition: translate var(--dur-in) var(--ease-ui); }
/* photo as tall as the text block: top = first link, bottom = Enquire */
.panel-photo { grid-column: 1 / 6; align-self: stretch; position: relative; }
.panel-photo img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transition: opacity var(--dur-ui) var(--ease-ui); }
.panel-photo img.is-on { opacity: 1; }
.panel-body { grid-column: 7 / 13; }
.list { display: flex; flex-direction: column; }
.list a { text-decoration: none; align-self: flex-start; transition: color var(--dur-line) var(--ease-ui), translate var(--dur-line) var(--ease-ui); }
/* hover: the text eases to --soft and shifts slightly right; no hover or pointer on the active link */
.list a[aria-current] { cursor: default; }
@media (hover: hover) and (pointer: fine) { .list a:not([aria-current]):hover { color: var(--soft); translate: var(--menu-shift) 0; } }
/* spacing from tokens: links → Glenn --head-gap, name → contacts --title-lead, contacts → Enquire --head-gap */
.foot { display: flex; flex-direction: column; align-items: flex-start; gap: var(--head-gap); margin-top: var(--head-gap); }
.title-lead { margin-top: var(--title-lead); }
.reach { display: flex; flex-direction: column; align-items: flex-start; }
/* line and hover: base.css .u-link */

@media (max-width: 900px) {
  .site-header { grid-template-columns: auto minmax(0, 1fr) auto; padding-block: calc(var(--bar-top) + var(--bar-ring)) var(--bar-top); }   /* ring top gap = right gap */
  .links, .actions { display: none; }
  .logo { grid-column: 1; }
  .menu, .is-scrolled .menu, .is-open .menu { position: relative; isolation: isolate; opacity: 1; visibility: visible; transition: color var(--dur-line) var(--ease-ui); }
  /* the following Menu ring: the label stays put and the ring appears around it; on the hero surface (--surface) it uses the page tone to stand out */
  .menu::before {
    content: ''; position: absolute; z-index: -1; left: 50%; top: 50%; width: var(--menu-ring); height: var(--menu-ring); translate: -50% -50%;
    border-radius: 50%; background: var(--surface); opacity: 0; transition: opacity var(--dur-ui) var(--ease-ui), background-color var(--dur-ui) var(--ease-ui);
  }
  .is-hero .menu::before { background: var(--ground); }
  .is-scrolled:not(.is-open) .menu::before { opacity: 1; }
  .site-nav .menu.on-dark, .site-nav .menu.on-dark:hover { color: var(--ink); }   /* the label's background is the ring */
  .panel { display: block; padding: var(--frame-y) var(--edge) var(--gap); }
  .panel-photo { display: none; }
  .list a { padding-block: var(--menu-pad); }   /* airier links, larger hit area */
}
</style>
