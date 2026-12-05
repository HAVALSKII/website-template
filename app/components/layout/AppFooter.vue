
<script setup lang="ts">
const config = useSiteConfig()
const getPublicAssetUrl = usePublicAssetUrl()
const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="app-footer">
    <BaseContainer size="xl">
      <div class="app-footer__main">
        <div class="app-footer__brand">
          <NuxtLink
            to="/"
            class="app-footer__logo"
            aria-label="На главную"
          >
            <img
              v-if="config.logo"
              :src="getPublicAssetUrl(config.logo)"
              :alt="config.name"
              width="180"
              height="46"
            >

            <span v-else>
              {{ config.name }}
            </span>
          </NuxtLink>

          <p class="app-footer__description">
            {{ config.description }}
          </p>
        </div>

        <div class="app-footer__navigation">
          <h3 class="app-footer__heading">
            Навигация
          </h3>

          <nav aria-label="Навигация в подвале">
            <ul class="app-footer__links">
              <li
                v-for="item in config.navigation"
                :key="item.href"
              >
                <a
                  v-if="item.external"
                  :href="item.href"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {{ item.label }}
                </a>

                <NuxtLink
                  v-else
                  :to="item.href"
                >
                  {{ item.label }}
                </NuxtLink>
              </li>
            </ul>
          </nav>
        </div>

        <div class="app-footer__contacts">
          <h3 class="app-footer__heading">
            Контакты
          </h3>

          <a
            v-if="config.contacts.phone"
            :href="`tel:${config.contacts.phone.replace(/[^\d+]/g, '')}`"
          >
            {{ config.contacts.phone }}
          </a>

          <a
            v-if="config.contacts.email"
            :href="`mailto:${config.contacts.email}`"
          >
            {{ config.contacts.email }}
          </a>

          <span v-if="config.contacts.address">
            {{ config.contacts.address }}
          </span>
        </div>
      </div>

      <div class="app-footer__bottom">
        <span>
          © {{ currentYear }} {{ config.name }}
        </span>

        <span class="app-footer__copyright">
          Все права защищены
        </span>
      </div>
    </BaseContainer>
  </footer>
</template>

<style lang="scss">
.app-footer {
  margin-top: auto;
  padding-top: 64px;
  background: var(--color-surface);
  color: var(--color-text);

  &__main {
    display: grid;
    grid-template-columns: minmax(0, 1.5fr) minmax(140px, 0.7fr) minmax(180px, 0.8fr);
    gap: 48px;
    padding-bottom: 56px;
  }

  &__brand {
    max-width: 320px;
  }

  &__logo {
    display: inline-flex;
    width: fit-content;
    align-items: center;
    color: var(--color-secondary);
    font-size: 20px;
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

  &__description {
    max-width: 280px;
    margin: 12px 0 0;
    color: var(--color-text-muted);
    font-size: 14px;
    line-height: 1.7;
  }

  &__heading {
    margin: 3px 0 20px;
    color: var(--color-text);
    font-size: 13px;
    font-weight: 600;
  }

  &__links {
    display: flex;
    flex-direction: column;
    gap: 13px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  &__navigation a,
  &__contacts a {
    width: fit-content;
    color: var(--color-text-muted);
    font-size: 14px;
    line-height: 1.5;
    text-decoration: none;
    transition: color var(--transition-base);

    &:hover {
      color: var(--color-primary);
    }

    &:focus-visible {
      outline: 2px solid var(--color-primary);
      outline-offset: 4px;
      border-radius: 2px;
    }
  }

  &__contacts {
    display: flex;
    align-items: flex-start;
    flex-direction: column;
    gap: 13px;

    span {
      color: var(--color-text-muted);
      font-size: 14px;
      line-height: 1.5;
    }
  }

  &__bottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    padding: 22px 0;
    border-top: 1px solid var(--color-border);
    color: var(--color-text-muted);
    font-size: 12px;
  }

  @media (max-width: 768px) {
    padding-top: 48px;

    &__main {
      grid-template-columns: 1fr 1fr;
      gap: 36px 28px;
      padding-bottom: 40px;
    }

    &__brand {
      grid-column: 1 / -1;
    }
  }

  @media (max-width: 480px) {
    &__main {
      grid-template-columns: 1fr;
      gap: 32px;
    }

    &__brand {
      grid-column: auto;
    }

    &__bottom {
      align-items: flex-start;
      flex-direction: column;
      gap: 8px;
      padding: 18px 0;
    }
  }
}

@media (prefers-reduced-motion: reduce) {
  .app-footer__navigation a,
  .app-footer__contacts a {
    transition: none;
  }
}
</style>
