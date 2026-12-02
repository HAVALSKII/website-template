
<script setup lang="ts">
import { homePage } from '~/config/pages/home'

usePageSeo(homePage.seo)
</script>

<template>
  <PageRenderer :sections="homePage.sections" />
</template>
