<script setup lang="ts">
defineProps<{ lines: string[]; emphasis?: string }>()
</script>

<template>
  <template v-for="(line, i) in lines" :key="i">
    <template v-if="emphasis && line.includes(emphasis)">{{ line.slice(0, line.indexOf(emphasis)) }}<em>{{ emphasis }}</em>{{ line.slice(line.indexOf(emphasis) + emphasis.length) }}</template>
    <template v-else>{{ line }}</template>
    <br v-if="i < lines.length - 1">
  </template>
</template>
