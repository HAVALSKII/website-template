
<template>
  <div class="app-layout">
    <AppHeader />

    <main class="app-layout__content">
      <slot />
    </main>

    <AppFooter />

    <AppNotification />
  </div>
</template>

<style lang="scss">
.app-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;

  &__content {
    flex: 1;
  }
}
</style>
