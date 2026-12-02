
<script setup lang="ts">
import type { PageSection } from '~/types/page'

defineProps<{
  sections: PageSection[]
}>()
</script>

<template>
  <div class="page-renderer">
    <SectionRenderer
      v-for="section in sections"
      :key="section.id"
      :section="section"
    />
  </div>
</template>

<style lang="scss" scoped>
.page-renderer {
  width: 100%;
  min-width: 0;
}
</style>
