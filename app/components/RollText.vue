<script setup lang="ts">
/* Navbar label hover roll: letters slide up in a mask while the same letters rise from below, slightly staggered. Hover is triggered by the parent (link / button), rules in base.css .roll. Accessible name = hidden full text, letters are aria-hidden. Kerning: inline-block letters lose the font's kerning (Local Partner was 1.7 px wider). After fonts load, each letter's real advance is measured from the hidden full text (Range) and the difference is applied as margin-right in em. */
const props = defineProps<{ text: string }>()
const chars = computed(() => [...props.text].map(c => (c === ' ' ? ' ' : c)))
const root = ref<HTMLElement | null>(null)
const sr = ref<HTMLElement | null>(null)
const cs = ref<HTMLElement[]>([])

const kern = () => {
  const node = sr.value?.firstChild
  if (!node || !cs.value.length) return
  const fs = parseFloat(getComputedStyle(sr.value!).fontSize)
  const r = document.createRange()
  const xs: number[] = []
  for (let i = 0; i <= props.text.length; i++) {
    r.setStart(node, Math.min(i, props.text.length - 1)); r.setEnd(node, Math.min(i + 1, props.text.length))
    const b = r.getBoundingClientRect()
    if (!b.width && !b.height) return   /* hidden (display: none): measured when it becomes visible */
    xs.push(i < props.text.length ? b.left : b.right)
  }
  cs.value.forEach((el, i) => {
    el.style.marginRight = ''
    if (i === cs.value.length - 1) return
    const d = (xs[i + 1] - xs[i]) - el.getBoundingClientRect().width
    if (Math.abs(d) > .01) el.style.marginRight = (d / fs).toFixed(4) + 'em'
  })
}
let ro: ResizeObserver | null = null
onMounted(() => {
  document.fonts.ready.then(() => {
    kern()
    ro = new ResizeObserver(kern)   /* hidden button (Menu) or a narrow view: measure again when the size changes; the result is the same, so there is no loop */
    if (root.value) ro.observe(root.value)
  })
})
onBeforeUnmount(() => ro?.disconnect())
</script>

<template>
  <span ref="root" class="roll"><span ref="sr" class="sr-only">{{ text }}</span><span class="roll-v" aria-hidden="true"><span v-for="(c, i) in chars" :key="i" ref="cs" class="roll-c" :style="{ '--i': i }" :data-c="c">{{ c }}</span></span></span>
</template>
