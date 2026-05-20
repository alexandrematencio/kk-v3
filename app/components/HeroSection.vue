<script setup lang="ts">
const { data: home } = await useHome()
const hero = computed(() => home.value!.hero)
</script>

<template>
  <section class="hero" data-screen-label="01 Accueil">
    <div class="hero-inner">
      <div class="hero-left">
        <div class="crown">
          <div class="stripes" aria-hidden="true">
            <span class="r"></span>
            <span class="w"></span>
            <span class="b"></span>
            <span class="w2"></span>
            <span class="r2"></span>
          </div>
          <div>{{ hero.eyebrow }}</div>
        </div>

        <h1>{{ hero.titleLine1 }}<br>{{ hero.titleLine2 }}<span class="amp">.</span></h1>
        <div class="thai-script">{{ hero.thaiScript }}</div>

        <p class="hero-lede">{{ hero.lede }}</p>
      </div>

      <div class="hero-right">
        <div class="stamp">{{ hero.stamp }}</div>
        <div class="quote">
          <span class="pull">«</span>{{ hero.quote }}<span class="pull">»</span>
        </div>
        <div class="sig">
          {{ hero.signatureName }}
          <small>{{ hero.signatureRole }}</small>
        </div>
      </div>
    </div>
  </section>
</template>
