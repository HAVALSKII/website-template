
<script setup lang="ts">
interface BreadcrumbItem {
  label: string
  href?: string
}

defineProps<{
  items: BreadcrumbItem[]
}>()
</script>

<template>
  <nav
    v-if="items.length"
    class="base-breadcrumbs"
    aria-label="Хлебные крошки"
  >
    <ol class="base-breadcrumbs__list">
      <li
        v-for="(item, index) in items"
        :key="`${item.label}-${index}`"
        class="base-breadcrumbs__item"
      >
        <NuxtLink
          v-if="item.href && index !== items.length - 1"
          :to="item.href"
          class="base-breadcrumbs__link"
        >
          {{ item.label }}
        </NuxtLink>

        <span
          v-else
          class="base-breadcrumbs__current"
          aria-current="page"
        >
          {{ item.label }}
        </span>

        <span
          v-if="index !== items.length - 1"
          class="base-breadcrumbs__separator"
          aria-hidden="true"
        >
          /
        </span>
      </li>
    </ol>
  </nav>
</template>

<style lang="scss" scoped>
.base-breadcrumbs {
  &__list {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  &__item {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
  }

  &__link {
    color: var(--color-text-muted);
    transition: color var(--transition-base);

    &:hover {
      color: var(--color-primary);
    }
  }

  &__current {
    color: var(--color-text);
    font-weight: 600;
  }

  &__separator {
    color: var(--color-text-muted);
  }
}
</style>
