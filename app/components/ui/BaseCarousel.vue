

<script setup lang="ts">
import { ref } from 'vue'

const props = withDefaults(defineProps<{
  showControls?: boolean
  gap?: number
}>(), {
  showControls: true,
  gap: 20,
})

const track = ref<HTMLElement | null>(null)

const scroll = (direction: 'prev' | 'next') => {
  if (!track.value) return

  const element = track.value
  const maxScroll = element.scrollWidth - element.clientWidth
  const currentScroll = element.scrollLeft

  if (maxScroll <= 0) return

  const distance = element.clientWidth * 0.8
  const threshold = 2

  if (direction === 'next') {
    if (currentScroll >= maxScroll - threshold) {
      element.scrollTo({
        left: 0,
        behavior: 'smooth',
      })
      return
    }

    element.scrollBy({
      left: distance,
      behavior: 'smooth',
    })
    return
  }

  if (currentScroll <= threshold) {
    element.scrollTo({
      left: maxScroll,
      behavior: 'smooth',
    })
    return
  }

  element.scrollBy({
    left: -distance,
    behavior: 'smooth',
  })
}
</script>


<template>
  <div class="base-carousel">
    <div class="base-carousel__viewport">
      <div
        ref="track"
        class="base-carousel__track"
        :style="{ '--carousel-gap': `${props.gap}px` }"
      >
        <slot />
      </div>
    </div>

    <div v-if="showControls" class="base-carousel__controls">
      <button
        type="button"
        class="base-carousel__button"
        aria-label="Предыдущие элементы"
        @click="scroll('prev')"
      >
        <span aria-hidden="true">&larr;</span>
      </button>

      <button
        type="button"
        class="base-carousel__button"
        aria-label="Следующие элементы"
        @click="scroll('next')"
      >
        <span aria-hidden="true">&rarr;</span>
      </button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.base-carousel {
  width: 100%;
  min-width: 0;

  &__viewport {
    width: 100%;
    min-width: 0;
    overflow: hidden;
  }

  &__track {
    display: flex;
    gap: var(--carousel-gap);
    width: 100%;
    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scroll-behavior: smooth;
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }

    :deep(> *) {
      flex: 0 0 auto;
      scroll-snap-align: start;
    }
  }

  &__controls {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 24px;
  }

  &__button {
    display: grid;
    width: 44px;
    height: 44px;
    place-items: center;
    border: 1px solid var(--color-border);
    border-radius: 50%;
    background: var(--color-surface);
    color: var(--color-text);
    font-size: 20px;
    cursor: pointer;
    transition: background 0.2s ease, color 0.2s ease;

    &:hover {
      background: var(--color-primary);
      color: #fff;
    }

    &:focus-visible {
      outline: 2px solid var(--color-primary);
      outline-offset: 3px;
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .base-carousel__track {
    scroll-behavior: auto;
  }
}
</style>
