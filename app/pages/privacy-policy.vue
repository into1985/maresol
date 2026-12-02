<script setup lang="ts">
/* Privacy policy page. Layout from the page's own language: t-display title, t-note date below; a register of rows with hairlines (title t-h3 1–4 | text t-body 5–12, reading width --measure), the same 4 | 8 split as Alanya and Homes. Emphasis words in “Who we share it with” use t-label, because the body font has no bold. */
definePageMeta({ alias: ['/no/privacy-policy'] })
const lang = useLang()
const t = useCopy()
const site = useRuntimeConfig().public.siteUrl
const p = computed(() => t.value.policy)
useLangHead('/privacy-policy')
useSeoMeta({
  title: () => p.value.title,
  description: () => p.value.description,
  ogSiteName: 'Maresol',
  ogLocale: () => (lang.value === 'no' ? 'nb_NO' : 'en_GB'),
  ogUrl: () => site + langPath(lang.value, '/privacy-policy')
})
</script>

<template>
  <SiteHeader />
  <main class="pp">
    <header class="pp-head">
      <h1 class="t-display">{{ p.heading }}</h1>
      <p class="t-note is-soft title-lead">{{ p.updated }}</p>
    </header>

    <div class="rows">
      <section v-for="r in p.rows" :key="r.id" class="row grid" :aria-labelledby="`pp-${r.id}`">
        <h2 :id="`pp-${r.id}`" class="t-h3">{{ r.h }}</h2>
        <div class="txt t-body">
          <dl v-if="r.parties" class="parties">
            <template v-for="[name, text] in r.parties" :key="name">
              <dt class="t-label">{{ name }}</dt>
              <dd>{{ text }}</dd>
            </template>
          </dl>
          <p v-for="(para, i) in r.ps" :key="i"><template v-for="(seg, j) in para" :key="j"><template v-if="typeof seg === 'string'">{{ seg }}</template><br v-else-if="'br' in seg"><a v-else class="u-link" :href="seg.href" v-bind="seg.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {}"><span>{{ seg.a }}</span></a></template></p>
        </div>
      </section>
    </div>
  </main>
  <SiteFooter />
  <EnquiryOverlay />
</template>

<style scoped>
h1, h2, p, dl, dd { margin: 0; }
a { color: inherit; }

/* top space = the hero frame (header + --bar-gap), content in the content container */
.pp { padding: var(--frame-y) var(--pad-x) var(--sec); }
.rows { margin-top: var(--head-gap); }
.row { padding-block: var(--head-gap); border-top: var(--hair) solid var(--rule); }
.row:last-child { border-bottom: var(--hair) solid var(--rule); }
.row h2 { grid-column: 1 / 5; }
.txt { grid-column: 5 / 13; max-width: var(--measure); }
.txt > * + * { margin-top: var(--title-lead); }
/* text links: line and hover from base.css .u-link */

/* parties: label → its text tight, the next label after a paragraph gap */
.parties dd { margin-top: var(--s-2); }
.parties dd + dt { margin-top: var(--title-lead); }

@media (max-width: 900px) {
  .row h2, .txt { grid-column: 1; }
}
</style>
