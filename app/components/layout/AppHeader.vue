
<script setup lang="ts">
const config = useSiteConfig()

const isMenuOpen = ref(false)

const closeMenu = () => {
  isMenuOpen.value = false
}
</script>

<template>
  <header class="app-header">
    <BaseContainer size="xl">
      <div class="app-header__inner">
        <NuxtLink
          to="/"
          class="app-header__logo"
          @click="closeMenu"
        >
          <img
            v-if="config.logo"
            :src="config.logo"
            :alt="config.name"
          >

          <span v-else>
            {{ config.name }}
          </span>
        </NuxtLink>

        <button
          class="app-header__toggle"
          type="button"
          :aria-expanded="isMenuOpen"
          aria-label="Открыть меню"
          @click="isMenuOpen = !isMenuOpen"
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          class="app-header__nav"
          :class="{ 'app-header__nav--open': isMenuOpen }"
          aria-label="Основная навигация"
        >
          <NuxtLink
            v-for="item in config.navigation"
            :key="item.href"
            :to="item.href"
            :target="item.external ? '_blank' : undefined"
            :rel="item.external ? 'noopener noreferrer' : undefined"
            class="app-header__link"
            @click="closeMenu"
          >
            {{ item.label }}
          </NuxtLink>
        </nav>
      </div>
    </BaseContainer>
  </header>
</template>

<style lang="scss">
.app-header {
  position: relative;
  z-index: 10;
  width: 100%;
  background: var(--color-background);
  border-bottom: 1px solid var(--color-border);

  &__inner {
    min-height: 76px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
  }

  &__logo {
    font-size: 20px;
    font-weight: 700;
  }

  &__nav {
    display: flex;
    align-items: center;
    gap: 28px;
  }

  &__link {
    color: var(--color-text-muted);
    transition: var(--transition-base);

    &:hover {
      color: var(--color-primary);
    }
  }

  &__toggle {
    display: none;
    flex-direction: column;
    gap: 5px;
    padding: 8px;
    border: 0;
    background: transparent;

    span {
      width: 24px;
      height: 2px;
      background: var(--color-text);
    }
  }

  @media (max-width: 768px) {
    &__toggle {
      display: flex;
    }

    &__nav {
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      display: none;
      flex-direction: column;
      align-items: stretch;
      gap: 0;
      padding: 12px 20px;
      background: var(--color-background);
      border-bottom: 1px solid var(--color-border);

      &--open {
        display: flex;
      }
    }

    &__link {
      padding: 14px 0;
    }
  }
}
</style>
