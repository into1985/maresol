<script setup lang="ts">
import jsonld from '~/data/jsonld.json'

definePageMeta({ alias: ['/no'] })
const lang = useLang()
const t = useCopy()
const site = useRuntimeConfig().public.siteUrl
const page = computed(() => site + langPath(lang.value, '/'))
const image = `${site}/maresol-Open-Graphic.jpg`

useSeoMeta({
  title: () => t.value.seo.title,
  description: () => t.value.seo.description,
  ogType: 'website',
  ogSiteName: 'Maresol',
  ogLocale: () => (lang.value === 'no' ? 'nb_NO' : 'en_GB'),
  ogLocaleAlternate: () => (lang.value === 'no' ? 'en_GB' : 'nb_NO'),
  ogTitle: () => t.value.seo.shareTitle,
  ogDescription: () => t.value.seo.share,
  ogUrl: () => page.value,
  ogImage: image,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: () => t.value.seo.imageAlt,
  twitterCard: 'summary_large_image',
  twitterTitle: () => t.value.seo.shareTitle,
  twitterDescription: () => t.value.seo.share,
  twitterImage: image
})

/* JSON-LD: the WebPage and the list of homes follow the page language */
const ld = computed(() => {
  const s = t.value.seo
  const g = structuredClone(jsonld) as { '@graph': Record<string, any>[] }
  const web = g['@graph'].find(n => n['@type'] === 'WebPage')!
  Object.assign(web, { url: page.value, name: s.pageName, description: s.description, inLanguage: lang.value === 'no' ? 'nb' : 'en-GB' })
  const list = g['@graph'].find(n => n['@type'] === 'ItemList')!
  list.name = s.listName
  for (const { item } of list.itemListElement) {
    if (item.description) item.description = s.prada
    item.amenityFeature?.forEach((f: { name: string }, i: number) => { f.name = s.amenities[i]! })
  }
  return JSON.stringify(g)
})
useLangHead('/')
useHead({ script: [{ type: 'application/ld+json', innerHTML: ld }] })
</script>

<template>
  <SiteHeader />
  <main>
    <HeroSection />
    <WhySection />
    <WhereMapSection />
    <CoastSection />
    <HomesSection />
    <MoreSection />
    <PurchaseSection />
    <PaymentSection />
    <OwnershipSection />
    <VisitSection />
    <ContactSection />
  </main>
  <EnquiryOverlay />
</template>
