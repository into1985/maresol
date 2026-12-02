<script setup lang="ts">
/* Footer, shared by the home page and /privacy-policy: © on the left (links to maresol.eu and skippern.yachts), Privacy policy on the right; hover: the line fades, the text turns accent. On the Privacy policy page the link has aria-current. */
const t = useCopy()
const lang = useLang()
const page = usePage()
const onPolicy = computed(() => page.value === '/privacy-policy')
</script>

<template>
  <footer class="foot">
    <p class="t-note is-soft">© 2026 <a href="https://maresol.eu/" target="_blank" rel="noopener noreferrer">Maresol</a>, {{ t.foot.by }} <a href="https://skippern.yachts/" target="_blank" rel="noopener noreferrer">Skippern Yachts AS</a></p>
    <p class="t-note is-soft"><NuxtLink :to="langPath(lang, '/privacy-policy')" :aria-current="onPolicy ? 'page' : undefined">{{ t.foot.policy }}</NuxtLink></p>
  </footer>
</template>

<style scoped>
p { margin-block: 0; }
/* hover: the line fades away (no motion) and the text turns accent */
a { color: inherit; text-decoration-color: currentColor; transition: color var(--dur-ui) var(--ease-ui), text-decoration-color var(--dur-ui) var(--ease-ui); }
@media (hover: hover) and (pointer: fine) { a:hover { color: var(--accent); text-decoration-color: transparent; } }
.foot {
  margin-inline: var(--pad-x); padding-block: var(--gap); border-top: var(--hair) solid var(--rule);
  display: flex; flex-wrap: wrap; justify-content: space-between; gap: var(--s-2) var(--gutter);
}
/* mobile: rows stacked and centred */
@media (max-width: 700px) { .foot { flex-direction: column; align-items: center; text-align: center; } }
</style>
