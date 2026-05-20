<script setup lang="ts">
const { data: home } = await useHome()
const footer = computed(() => home.value!.footer)
</script>

<template>
  <footer>
    <div class="grid">
      <div>
        <div class="brand">{{ footer.brandLine1 }}&nbsp;<em>{{ footer.brandLine2 }}</em><span style="color:var(--red);">.</span></div>
        <p style="max-width:36ch; opacity:.85;">{{ footer.tagline }}</p>
      </div>
      <div v-for="col in footer.columns" :key="col.heading">
        <h5>{{ col.heading }}</h5>
        <ul>
          <li v-for="link in col.links" :key="link.label">
            <a :href="link.href">{{ link.label }}</a>
          </li>
        </ul>
      </div>
    </div>
    <p class="farewell">{{ footer.farewell }}<small>{{ footer.farewellSign }}</small></p>
    <div class="legal">
      <span v-for="line in footer.legal" :key="line">{{ line }}</span>
    </div>
  </footer>
</template>
