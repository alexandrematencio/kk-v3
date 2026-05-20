<script setup lang="ts">
const { data: home } = await useHome()
const venez = computed(() => home.value!.venez)
</script>

<template>
  <section id="venez" class="venez" data-screen-label="05 Venir">
    <div class="wrap">
      <div class="chapter">
        <span class="num">{{ venez.chapter.split(' — ')[0] }}</span> — {{ venez.chapter.split(' — ')[1] }}
      </div>

      <div class="grid">
        <div>
          <h2>
            <TitleLines :lines="venez.titleLines" :emphasis="venez.titleEmphasis" />
          </h2>
          <p class="lede">{{ venez.lede }}</p>

          <div class="info">
            <div><b>Adresse</b>{{ venez.address }}</div>
            <div><b>Métro</b>{{ venez.metro }}</div>
            <div><b>Téléphone</b><a :href="venez.phoneHref">{{ venez.phone }}</a></div>
            <div><b>Écrire</b><a :href="`mailto:${venez.email}`">{{ venez.email }}</a></div>
          </div>

          <div class="hours">
            <div v-for="h in venez.hours" :key="h.label" :class="{ closed: h.closed }">
              <span :style="h.muted ? 'opacity:.6;' : ''">{{ h.label }}</span>
              <b :style="h.muted ? 'opacity:.6;' : h.closed ? 'color:#f3c46b;' : ''">{{ h.value }}</b>
            </div>
          </div>

          <div class="actions">
            <a
              v-for="a in venez.actions"
              :key="a.label"
              class="btn"
              :class="{ primary: a.primary }"
              :href="a.href"
            >{{ a.label }}</a>
          </div>
        </div>

        <div class="ticket" id="salle">
          <div class="stub">
            <span>{{ venez.ticketStub }}</span>
            <span>{{ venez.ticketNumber }}</span>
          </div>
          <h4>
            <template v-for="(line, i) in venez.ticketTitleLines" :key="i">
              {{ line }}<br v-if="i < venez.ticketTitleLines.length - 1">
            </template>
          </h4>
          <p>{{ venez.ticketBody }}</p>

          <div class="seats" aria-hidden="true">
            <div class="seat">2</div><div class="seat">2</div><div class="seat">4</div><div class="seat">4</div><div class="seat">2</div><div class="seat">2</div><div class="seat">2</div>
            <div class="seat">2</div><div class="seat x">·</div><div class="seat">4</div><div class="seat">4</div><div class="seat x">·</div><div class="seat">2</div><div class="seat">2</div>
            <div class="seat k">B</div><div class="seat k">B</div><div class="seat x">·</div><div class="seat x">·</div><div class="seat x">·</div><div class="seat kitchen">Cuisine ouverte</div>
          </div>

          <p style="margin-top:22px; font-style: italic; font-size: 16px;">{{ venez.ticketCourtyard }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
