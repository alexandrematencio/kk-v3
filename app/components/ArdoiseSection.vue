<script setup lang="ts">
const { data: home } = await useHome()
const { data: rows } = await useAsyncData('ardoise', () =>
  queryCollection('ardoise').order('order', 'ASC').all()
)
const ardoise = computed(() => home.value!.ardoise)
</script>

<template>
  <section class="ardoise" data-screen-label="03 L'ardoise">
    <div class="wrap">
      <div class="chapter">
        <span class="num">{{ ardoise.chapter.split(' — ')[0] }}</span> — {{ ardoise.chapter.split(' — ')[1] }}
      </div>

      <div class="grid">
        <div>
          <h2>
            <TitleLines :lines="ardoise.titleLines" :emphasis="ardoise.titleEmphasis" />
          </h2>
          <div class="date">{{ ardoise.date }}</div>
          <p style="font-family:'Bodoni Moda',serif; font-style:italic; font-size: 22px; line-height:1.45; max-width: 30ch;">
            {{ ardoise.lede }}
          </p>
          <p style="font-family:'DM Mono', monospace; font-size: 12px; letter-spacing:.18em; text-transform: uppercase; color: rgba(243,234,214,.7); margin-top: 28px;">
            {{ ardoise.warning }}
          </p>
        </div>

        <div class="blackboard" role="figure" aria-label="Ardoise du jour">
          <div class="bhead">
            <h3>{{ ardoise.boardTitle }}</h3>
            <small>{{ ardoise.boardSubtitle }}</small>
          </div>

          <template v-for="row in rows" :key="row.id">
            <div class="row">
              <span>{{ row.title }}</span>
              <span class="leader"></span>
              <span class="price">{{ row.price }}</span>
            </div>
            <div v-if="row.subtitle" class="row" style="margin-bottom: 14px;">
              <sub>{{ row.subtitle }}</sub>
            </div>
          </template>

          <div class="menu-tag" v-html="ardoise.tuesdaySpecial.replace('khao soi', '<b>khao soi</b>')" />
        </div>
      </div>
    </div>
  </section>
</template>
