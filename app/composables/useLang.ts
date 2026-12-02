import { COPY } from '~/data/copy'

export type Lang = 'en' | 'no'

/* Language from the URL: /no and /no/… are Norwegian, everything else English. */
export const useLang = () => {
  const route = useRoute()
  return computed<Lang>(() => (/^\/no(\/|$)/.test(route.path) ? 'no' : 'en'))
}

export const useCopy = () => {
  const lang = useLang()
  return computed(() => COPY[lang.value])
}

/* Page paths per language; `page` is the English path ('/' or '/privacy-policy'). */
export const langPath = (lang: Lang, page: string) => (lang === 'no' ? (page === '/' ? '/no' : '/no' + page) : page)

/* The English path of the current page, whichever language is shown. */
export const usePage = () => {
  const route = useRoute()
  return computed(() => route.path.replace(/^\/no(?=\/|$)/, '') || '/')
}

/* html lang, canonical and the hreflang pair for a page that exists in both languages. */
export const useLangHead = (page?: string) => {
  const lang = useLang()
  const site = useRuntimeConfig().public.siteUrl
  const url = (l: Lang) => site + langPath(l, page!)
  useHead({
    htmlAttrs: { lang: computed(() => (lang.value === 'no' ? 'nb' : 'en-GB')) },
    link: page
      ? computed(() => [
          { rel: 'canonical', href: url(lang.value) },
          { rel: 'alternate', hreflang: 'en', href: url('en') },
          { rel: 'alternate', hreflang: 'nb', href: url('no') },
          { rel: 'alternate', hreflang: 'x-default', href: url('en') },
        ])
      : [],
  })
}
