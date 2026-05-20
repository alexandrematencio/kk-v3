<script setup lang="ts">
const { data: pillars } = await useAsyncData('pillars', () =>
  queryCollection('pillars').order('order', 'ASC').all()
)
</script>

<template>
  <section class="pillars">
    <div class="wrap" style="max-width:1320px;">
      <div class="grid">
        <div v-for="p in pillars" :key="p.id" class="col">
          <div class="num">{{ p.roman }}</div>
          <h3>{{ p.title }}</h3>
          <p>{{ p.body }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
