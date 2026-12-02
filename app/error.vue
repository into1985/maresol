<script setup lang="ts">
/* 404 / error page. Nuxt shows it for every error; the copy is for 404, other errors get the same message. Layout from the privacy page header: t-display title, t-lead line, a link like the header “Send an enquiry” (ink + accent line). Content on the container's left line, vertically centred in the viewport; header and footer as elsewhere. */
import type { NuxtError } from '#app'
defineProps<{ error: NuxtError }>()
const t = useCopy()
const lang = useLang()
useLangHead()
useHead({ title: () => t.value.notFound.title, meta: [{ name: 'robots', content: 'noindex' }] })
const home = () => clearError({ redirect: langPath(lang.value, '/') })
</script>

<template>
  <SiteHeader />
  <main class="nf">
    <h1 class="t-display">{{ t.notFound.heading }}</h1>
    <p class="t-lead title-lead">{{ t.notFound.text }}</p>
    <a class="back t-body" :href="langPath(lang, '/')" @click.prevent="home">{{ t.notFound.back }} <span aria-hidden="true">→</span></a>
  </main>
  <SiteFooter />
  <EnquiryOverlay />
</template>

<style scoped>
h1, p { margin: 0; }
.nf {
  min-height: 100svh;
  display: flex; flex-direction: column; justify-content: center; align-items: flex-start;
  padding: var(--frame-y) var(--pad-x);   /* top and bottom frame as in the hero */
}
.back {
  margin-top: var(--head-gap); color: var(--ink);
  text-decoration-line: underline; text-decoration-color: var(--accent); text-decoration-thickness: var(--hair); text-underline-offset: .5em;
}
</style>
