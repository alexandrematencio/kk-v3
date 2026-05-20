<script setup lang="ts">
import type { MenuSlug } from '~/composables/useMenu'

const { data: home } = await useHome()
const { data: menu } = await useMenu()

const carte = computed(() => home.value!.carte)

const sectionsByColumn = computed(() => ({
  1: carte.value.sections.filter(s => s.column === 1),
  2: carte.value.sections.filter(s => s.column === 2)
}))

function formatPrice(eur: number): string {
  // 8.5 -> "8,50 €"   3 -> "3,00 €"
  return eur.toFixed(2).replace('.', ',') + ' €'
}
</script>

<template>
  <section id="carte" class="carte" data-screen-label="04 La carte">
    <div class="wrap">
      <div class="chapter">
        <span class="num">{{ carte.chapter.split(' — ')[0] }}</span> — {{ carte.chapter.split(' — ')[1] }}
      </div>

      <div class="subhead">{{ carte.subhead }}</div>
      <h2>{{ carte.title }}</h2>
      <div class="ornament">{{ carte.ornament }}</div>

      <div class="carte-cols">
        <div v-for="col in [1, 2]" :key="col">
          <div
            v-for="section in sectionsByColumn[col]"
            :key="section.slug"
            class="menu-section"
          >
            <h3>{{ section.title }} <span class="thai">{{ section.thai }}</span></h3>
            <p class="blurb">{{ section.blurb }}</p>

            <div
              v-for="dish in (menu?.[section.slug as MenuSlug] ?? [])"
              :key="dish.id"
              class="dish"
            >
              <div class="name">
                <span class="fr">{{ dish.title }}</span>
                <span v-if="dish.thai" class="th">{{ dish.thai }}</span>
                <span v-if="dish.spicy > 0" class="badge spicy">Piquant</span>
                <span v-if="dish.veg" class="badge veg">Veggie</span>
                <span v-if="dish.house" class="badge house">{{ dish.house }}</span>
              </div>
              <div class="price">{{ formatPrice(dish.price) }}</div>
              <div class="desc">{{ dish.description }}</div>
            </div>
          </div>
        </div>
      </div>

      <div class="legend" aria-label="Légende">
        <span class="badge spicy">Piquant</span>
        <span class="badge veg">Veggie</span>
        <span class="badge house">Spécialité maison</span>
      </div>

      <p class="footnote">{{ carte.footnote }}</p>
    </div>
  </section>
</template>
