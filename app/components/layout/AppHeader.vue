
<script setup lang="ts">
const config = useSiteConfig()
const route = useRoute()
const getPublicAssetUrl = usePublicAssetUrl()

const isMenuOpen = ref(false)

const closeMenu = () => {
  isMenuOpen.value = false
}

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

const contactHref = computed(() => {
  return (
    config.navigation.find((item) => item.href.includes('#contacts'))?.href
    ?? '/#contacts-main'
  )
})

watch(
  () => route.fullPath,
  closeMenu,
)
</script>

<template>
  <header
    class="app-header"
    @keydown.esc="closeMenu"
  >
    <BaseContainer size="xl">
      <div class="app-header__inner">
        <NuxtLink
          to="/"
          class="app-header__logo"
          aria-label="На главную"
          @click="closeMenu"
        >
          <img
            v-if="config.logo"
            class="app-header__logo-image"
            :src="getPublicAssetUrl(config.logo)"
            :alt="config.name"
            width="180"
            height="46"
          >

          <span v-else>
            {{ config.name }}
          </span>
        </NuxtLink>

        <button
          class="app-header__toggle"
          :class="{ 'app-header__toggle--active': isMenuOpen }"
          type="button"
          :aria-expanded="isMenuOpen"
          :aria-label="isMenuOpen ? 'Закрыть меню' : 'Открыть меню'"
          aria-controls="main-navigation"
          @click="toggleMenu"
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          id="main-navigation"
          class="app-header__nav"
          :class="{ 'app-header__nav--open': isMenuOpen }"
          aria-label="Основная навигация"
        >
          <template
            v-for="item in config.navigation"
            :key="item.href"
          >
            <a
              v-if="item.external"
              :href="item.href"
              target="_blank"
              rel="noopener noreferrer"
              class="app-header__link"
              @click="closeMenu"
            >
              {{ item.label }}
            </a>

            <NuxtLink
              v-else
              :to="item.href"
              class="app-header__link"
              @click="closeMenu"
            >
              {{ item.label }}
            </NuxtLink>
          </template>

          <NuxtLink
            :to="contactHref"
            class="app-header__mobile-cta"
            @click="closeMenu"
          >
            Оставить заявку
            <span aria-hidden="true">↗</span>
          </NuxtLink>
        </nav>

        <NuxtLink
          :to="contactHref"
          class="app-header__cta"
        >
          Оставить заявку
          <span aria-hidden="true">↗</span>
        </NuxtLink>
      </div>
    </BaseContainer>
  </header>
</template>

<style lang="scss">
.app-header {
  position: sticky;
  top: 0;
  z-index: var(--z-sticky);
  width: 100%;
  border-bottom: 1px solid rgb(32 37 45 / 5%);
  background: rgb(248 247 244 / 92%);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);

  &__inner {
    position: relative;
    min-height: var(--header-height);
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    gap: 32px;
  }

  &__logo {
    display: inline-flex;
    width: fit-content;
    min-width: 0;
    align-items: center;
    color: var(--color-secondary);
    font-size: 19px;
    font-weight: 700;
    letter-spacing: -0.04em;
    text-decoration: none;

    img {
      display: block;
      max-width: 180px;
      max-height: 46px;
      object-fit: contain;
    }
  }

  &__nav {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: clamp(20px, 2.5vw, 36px);
  }

  &__link {
    position: relative;
    padding: 8px 0 6px;
    color: var(--color-text-muted);
    font-size: 14px;
    font-weight: 500;
    text-decoration: none;
    white-space: nowrap;
    transition: color var(--transition-base);

    &::after {
      position: absolute;
      right: 0;
      bottom: 2px;
      left: 0;
      height: 1.5px;
      border-radius: var(--radius-full);
      background: var(--color-primary);
      content: '';
      transform: scaleX(0);
      transform-origin: left center;
      transition: transform 250ms ease;
    }

    &:hover {
      color: var(--color-primary);

      &::after {
        transform: scaleX(1);
      }
    }

    &:focus-visible {
      outline: 2px solid var(--color-primary);
      outline-offset: 5px;
      border-radius: 2px;
    }
  }

  &__cta,
  &__mobile-cta {
    display: inline-flex;
    min-height: 46px;
    align-items: center;
    justify-content: center;
    gap: 14px;
    padding: 0 12px 0 20px;
    border: 1px solid var(--color-primary);
    border-radius: 12px;
    background: var(--color-primary);
    color: #fff;
    font-size: 13px;
    font-weight: 600;
    text-decoration: none;
    white-space: nowrap;
    transition:
      background var(--transition-base),
      transform var(--transition-base);

    span {
      display: inline-flex;
      width: 26px;
      height: 26px;
      align-items: center;
      justify-content: center;
      border-radius: 8px;
      background: rgb(255 255 255 / 15%);
      font-size: 16px;
      transition: transform var(--transition-base);
    }

    &:hover {
      transform: translateY(-1px);
      background: var(--color-primary-hover);

      span {
        transform: translate(2px, -2px);
      }
    }

    &:focus-visible {
      outline: 3px solid var(--color-primary);
      outline-offset: 4px;
    }
  }

  &__cta {
    justify-self: end;
  }

  &__mobile-cta {
    display: none;
  }

  &__toggle {
    display: none;
    width: 44px;
    height: 44px;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 5px;
    padding: 8px;
    border: 1px solid var(--color-border);
    border-radius: 12px;
    background: var(--color-surface);
    cursor: pointer;

    span {
      display: block;
      width: 20px;
      height: 2px;
      border-radius: var(--radius-full);
      background: var(--color-secondary);
      transition:
        transform var(--transition-base),
        opacity var(--transition-fast);
    }

    &--active {
      span:first-child {
        transform: translateY(7px) rotate(45deg);
      }

      span:nth-child(2) {
        opacity: 0;
      }

      span:last-child {
        transform: translateY(-7px) rotate(-45deg);
      }
    }

    &:focus-visible {
      outline: 2px solid var(--color-primary);
      outline-offset: 3px;
    }
  }

  @media (max-width: 900px) {
    &__inner {
      gap: 20px;
    }

    &__nav {
      gap: 18px;
    }

    &__link {
      font-size: 13px;
    }

    &__cta {
      font-size: 12px;
    }
  }

  @media (max-width: 768px) {
    &__inner {
      min-height: var(--header-height);
      display: flex;
      justify-content: space-between;
      gap: 16px;
    }

    &__toggle {
      display: flex;
      order: 3;
    }

    &__cta {
      display: none;
    }

    &__nav {
      position: absolute;
      top: calc(100% + 1px);
      right: calc(-1 * var(--container-padding));
      left: calc(-1 * var(--container-padding));
      display: flex;
      align-items: stretch;
      flex-direction: column;
      gap: 0;
      padding: 12px var(--container-padding) 20px;
      border-bottom: 1px solid var(--color-border);
      background: var(--color-background);
      box-shadow: var(--shadow-md);
      opacity: 0;
      visibility: hidden;
      transform: translateY(-8px);
      transition:
        opacity var(--transition-base),
        transform var(--transition-base),
        visibility var(--transition-base);

      &--open {
        opacity: 1;
        visibility: visible;
        transform: translateY(0);
      }
    }

    &__link {
      padding: 15px 0;
      border-bottom: 1px solid var(--color-border);
      font-size: 15px;

      &::after {
        display: none;
      }
    }

    &__mobile-cta {
      display: inline-flex;
      align-self: flex-start;
      margin-top: 18px;
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .app-header__link,
  .app-header__link::after,
  .app-header__cta,
  .app-header__cta span,
  .app-header__toggle span,
  .app-header__nav {
    transition: none;
  }
}
</style>
