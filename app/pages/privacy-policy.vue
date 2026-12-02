<script setup lang="ts">
/* Privacy policy page. Layout from the page's own language: t-display title, t-note date below; a register of rows with hairlines (title t-h3 1–4 | text t-body 5–12, reading width --measure), the same 4 | 8 split as Alanya and Homes. Emphasis words in “Who we share it with” use t-label, because the body font has no bold. */
const site = useRuntimeConfig().public.siteUrl
useHead({ link: [{ rel: 'canonical', href: `${site}/privacy-policy` }] })
useSeoMeta({
  title: 'Privacy policy | Maresol',
  description: 'How Maresol, operated by Skippern Yachts AS, collects and uses personal data sent through this page.',
  ogSiteName: 'Maresol',
  ogLocale: 'en_GB',
  ogUrl: `${site}/privacy-policy`
})
</script>

<template>
  <SiteHeader />
  <main class="pp">
    <header class="pp-head">
      <h1 class="t-display">Privacy policy</h1>
      <p class="t-note is-soft title-lead">Last updated: 2 December 2026</p>
    </header>

    <div class="rows">
      <section class="row grid" aria-labelledby="pp-who">
        <h2 id="pp-who" class="t-h3">Who we are</h2>
        <div class="txt t-body">
          <p>Maresol is a brand operated by Skippern Yachts AS (company ID 932 726 874), Pastor Løkens vei 3, 1410 Kolbotn, Norway. Skippern Yachts AS is responsible for the personal data collected through this page.</p>
          <p>Email: <a class="u-link" href="mailto:contact@maresol.eu"><span>contact@maresol.eu</span></a><br>Phone: <a class="u-link" href="tel:+4790081217"><span>+47 900 81 217</span></a></p>
        </div>
      </section>

      <section class="row grid" aria-labelledby="pp-collect">
        <h2 id="pp-collect" class="t-h3">What we collect</h2>
        <div class="txt t-body">
          <p>You can visit this page without giving us any personal details. When you send an enquiry, we receive the name, the email address or phone number and the message you enter.</p>
          <p>Our hosting provider also records standard technical information, such as your IP address and your browser and device type, to keep the site running and secure.</p>
        </div>
      </section>

      <section class="row grid" aria-labelledby="pp-use">
        <h2 id="pp-use" class="t-h3">How we use it</h2>
        <div class="txt t-body">
          <p>We use your details only to answer your enquiry and to follow it up, for example to suggest homes or to arrange a viewing. We do not add you to a newsletter or send you marketing unless you ask us to.</p>
          <p>We process your details because you asked us to contact you (Article 6(1)(b) GDPR). We process technical information because we have a legitimate interest in a secure and working site (Article 6(1)(f) GDPR).</p>
        </div>
      </section>

      <section class="row grid" aria-labelledby="pp-share">
        <h2 id="pp-share" class="t-h3">Who we share it with</h2>
        <div class="txt t-body">
          <dl class="parties">
            <dt class="t-label">Memoshome</dt>
            <dd>Where it is needed to answer your enquiry, for example to arrange viewings in Alanya, we share your name, contact details and message with our partner Memoshome in Turkey. Turkey is outside the European Economic Area. We share only what your enquiry requires. Because this transfer is needed to answer your request, it is based on Article 49(1)(b) GDPR.</dd>
            <dt class="t-label">Service providers</dt>
            <dd>Vercel Inc. hosts this site and Resend delivers the enquiry emails. Both are based in the United States, process data on our behalf and only on our instructions, and protect transfers from the European Economic Area under the EU–US Data Privacy Framework and the EU Standard Contractual Clauses. Our email provider also stores the enquiries we receive.</dd>
          </dl>
          <p>We do not sell, trade or rent your personal data.</p>
        </div>
      </section>

      <section class="row grid" aria-labelledby="pp-keep">
        <h2 id="pp-keep" class="t-h3">How long we keep it</h2>
        <div class="txt t-body">
          <p>We keep your enquiry for as long as we are in contact with you, and delete it 24 months after our last contact, unless the law requires us to keep records for longer, for example after a purchase.</p>
        </div>
      </section>

      <section class="row grid" aria-labelledby="pp-cookies">
        <h2 id="pp-cookies" class="t-h3">Cookies</h2>
        <div class="txt t-body">
          <p>This page does not use cookies. We count visits with Vercel Web Analytics, which works without cookies and does not identify you.</p>
        </div>
      </section>

      <section class="row grid" aria-labelledby="pp-rights">
        <h2 id="pp-rights" class="t-h3">Your rights</h2>
        <div class="txt t-body">
          <p>You can ask to see the personal data we hold about you, have it corrected or deleted, restrict or object to how we use it, or receive a copy of it. Write to <a class="u-link" href="mailto:contact@maresol.eu"><span>contact@maresol.eu</span></a>.</p>
          <p>If you believe we handle your data wrongly, you can complain to the Norwegian Data Protection Authority, Datatilsynet (<a class="u-link" href="https://www.datatilsynet.no/" target="_blank" rel="noopener noreferrer"><span>datatilsynet.no</span></a>).</p>
        </div>
      </section>

      <section class="row grid" aria-labelledby="pp-changes">
        <h2 id="pp-changes" class="t-h3">Changes</h2>
        <div class="txt t-body">
          <p>We may update this policy. The date at the top shows when it was last changed.</p>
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
