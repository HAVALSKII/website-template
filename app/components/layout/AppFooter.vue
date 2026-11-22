
<script setup lang="ts">
const config = useSiteConfig()

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="app-footer">
    <BaseContainer size="xl">
      <div class="app-footer__inner">
        <div class="app-footer__brand">
          <NuxtLink to="/" class="app-footer__logo">
            {{ config.name }}
          </NuxtLink>

          <p>{{ config.description }}</p>
        </div>

        <div class="app-footer__contacts">
          <a
            v-if="config.contacts.phone"
            :href="`tel:${config.contacts.phone.replace(/[^+\d]/g, '')}`"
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
        © {{ currentYear }} {{ config.name }}
      </div>
    </BaseContainer>
  </footer>
</template>

<style lang="scss">
.app-footer {
  margin-top: auto;
  padding-top: 48px;
  color: var(--color-text);
  background: var(--color-surface);

  &__inner {
    display: flex;
    justify-content: space-between;
    gap: 32px;
    padding-bottom: 32px;
  }

  &__logo {
    font-size: 20px;
    font-weight: 700;
  }

  &__brand p {
    color: var(--color-text-muted);
  }

  &__contacts {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__bottom {
    padding-block: 20px;
    border-top: 1px solid var(--color-border);
    color: var(--color-text-muted);
    font-size: 14px;
  }

  @media (max-width: 600px) {
    &__inner {
      flex-direction: column;
    }
  }
}
</style>
