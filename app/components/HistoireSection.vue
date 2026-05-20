<script setup lang="ts">
const { data: home } = await useHome()
const histoire = computed(() => home.value!.histoire)
</script>

<template>
  <section id="histoire" class="histoire" data-screen-label="02 L'histoire">
    <div class="wrap">
      <div class="chapter">
        <span class="num">{{ histoire.chapter.split(' — ')[0] }}</span> — {{ histoire.chapter.split(' — ')[1] }}
      </div>

      <div class="grid">
        <div>
          <h2>
            <TitleLines :lines="histoire.titleLines" :emphasis="histoire.titleEmphasis" />
          </h2>

          <div class="timeline">
            <div v-for="t in histoire.timeline" :key="t.year">
              <b>{{ t.year }}</b>{{ t.label }}
            </div>
          </div>
        </div>

        <div class="body">
          <p v-for="(para, i) in histoire.paragraphs" :key="i" :class="{ dropcap: i === 0 }">{{ para }}</p>
        </div>
      </div>

      <div class="photos" style="margin-top: 56px;">
        <div class="col">
          <div class="photo wide"><span>{{ histoire.photo1Caption }}</span></div>
        </div>
        <div class="col">
          <div class="photo wide dark"><span>{{ histoire.photo2Caption }}</span></div>
        </div>
      </div>
    </div>
  </section>
</template>
