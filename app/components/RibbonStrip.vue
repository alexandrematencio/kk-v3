<script setup lang="ts">
const { data: home } = await useHome()
const items = computed(() => home.value!.ribbon)
</script>

<template>
  <div class="ribbon" aria-hidden="true">
    <div class="track">
      <span v-for="n in 2" :key="n">
        <template v-for="item in items" :key="item"><i></i> {{ item }} </template>
        <i></i>
      </span>
    </div>
  </div>
</template>
