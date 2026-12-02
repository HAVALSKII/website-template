
<script setup lang="ts">
import { computed } from 'vue'
import type { PageSection } from '~/types/page'
import { sectionRegistry } from './sectionRegistry'

const props = defineProps<{
  section: PageSection
}>()

const sectionComponent = computed(() => {
  return sectionRegistry[props.section.type]
})
</script>

<template>
  <component
    :is="sectionComponent"
    v-bind="section"
  />
</template>

