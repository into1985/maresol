// MARESOL × Memoshome. Nuxt 4, SSR.
export default defineNuxtConfig({
  compatibilityDate: '2026-11-20',
  devtools: { enabled: false },
  /* live domain: canonical, og:url and the absolute og:image address */
  runtimeConfig: { public: { siteUrl: 'https://memos.maresol.eu' } },
  modules: ['@vercel/analytics/nuxt'],
  css: ['~/assets/css/tokens.css', '~/assets/css/base.css'],
  /* Image src in templates = a plain path into public/, not a Vite import: images can be swapped (.jpg / .png / .webp) and a missing file only gives a 404, not a component load error. */
  vite: { vue: { template: { transformAssetUrls: false } }, optimizeDeps: { include: ['lenis'] } },   /* Lenis pre-bundled: dev doesn't reload the page on first use */
  app: {
    head: {
      htmlAttrs: { lang: 'en-GB' },
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'preload', href: '/font/KelmithaCntr-ExtraLight.woff2', as: 'font', type: 'font/woff2', crossorigin: '' },
        { rel: 'preload', href: '/font/VonticaSans-Regular.woff2', as: 'font', type: 'font/woff2', crossorigin: '' },
        /* header labels and the hero Enquire are on the first screen: otherwise the font was found only via CSS → a fallback font flash */
        { rel: 'preload', href: '/font/LeniaSoft-Medium.woff2', as: 'font', type: 'font/woff2', crossorigin: '' }
      ]
    }
  }
})
