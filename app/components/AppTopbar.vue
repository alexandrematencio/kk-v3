<script setup lang="ts">
const { data: home } = await useHome()
const topbar = computed(() => home.value!.topbar)
</script>

<template>
  <header class="topbar">
    <nav class="left">
      <a v-for="link in topbar.links" :key="link.href" :href="link.href">{{ link.label }}</a>
    </nav>
    <a class="center" href="#" :aria-label="`${topbar.brand} — accueil`">
      <span class="display" style="font-size:18px; font-weight:800; letter-spacing:.02em;">{{ topbar.brand }}</span>
    </a>
    <nav class="right">
      <a class="phone" :href="topbar.phoneHref">{{ topbar.phoneLabel }}</a>
      <a class="reserve" :href="topbar.ctaHref">{{ topbar.ctaLabel }}</a>
    </nav>
  </header>
</template>
