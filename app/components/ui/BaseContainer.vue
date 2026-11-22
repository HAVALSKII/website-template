
<script setup lang="ts">
type ContainerSize = 'sm' | 'md' | 'lg' | 'xl' | 'full'

withDefaults(
  defineProps<{
    size?: ContainerSize
  }>(),
  {
    size: 'lg',
  },
)
</script>

<template>
  <div
    class="base-container"
    :class="`base-container--${size}`"
  >
    <slot />
  </div>
</template>

<style lang="scss">

.base-container {
  width: 100%;
  max-width: 1200px;
  margin-inline: auto;
  padding-inline: var(--container-padding);
  box-sizing: border-box;

  &--sm {
    max-width: 640px;
  }

  &--md {
    max-width: 768px;
  }

  &--lg {
    max-width: 1024px;
  }

  &--xl {
    max-width: 1200px;
  }

  &--full {
    max-width: none;
  }
}

</style>
