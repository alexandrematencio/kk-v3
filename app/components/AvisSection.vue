<script setup lang="ts">
const { data: home } = await useHome()
const { data: cards } = await useAsyncData('avis', () =>
  queryCollection('avis').order('order', 'ASC').all()
)
const avis = computed(() => home.value!.avis)
</script>

<template>
  <section class="avis">
    <div class="wrap">
      <div class="chapter" style="justify-content:center;">
        <span class="num">{{ avis.chapter.split(' — ')[0] }}</span> — {{ avis.chapter.split(' — ')[1] }}
      </div>
      <h2>
        <template v-for="(line, i) in avis.titleLines" :key="i">
          {{ line }}<br v-if="i < avis.titleLines.length - 1">
        </template>
      </h2>
      <div class="stars">{{ avis.stars }}</div>

      <div class="grid">
        <div v-for="card in cards" :key="card.id" class="quote-card">
          <p>{{ card.quote }}</p>
          <div class="who">
            <b>{{ card.author }}</b> · {{ card.location }} &nbsp;·&nbsp; {{ card.source }}
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
