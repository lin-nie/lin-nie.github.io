<script setup lang="ts">
import { useLocale } from '../content'

const { content } = useLocale()
</script>

<template>
  <section class="service">
    <h2 class="service__title">{{ content.serviceTitle }}</h2>

    <template v-for="group in content.service" :key="group.label">
      <h3 class="service__subtitle">{{ group.label }}</h3>
      <ul class="service__list">
        <li v-for="item in group.items" :key="item.area">
          <span class="service__area">{{ item.area }}</span>
          <span v-html="item.html"></span>
        </li>
      </ul>
    </template>
  </section>
</template>

<style scoped>
.service {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 var(--space-3) var(--space-5);
}

.service__title {
  font-size: 1.375rem;
  margin: 0 0 var(--space-3);
}

.service__subtitle {
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--color-text-muted);
  margin: var(--space-3) 0 0.5rem;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}

.service__subtitle:first-of-type {
  margin-top: 0;
}

.service__list {
  margin: 0;
  padding-left: 1.2rem;
}

.service__list li {
  margin-bottom: 0.5rem;
}

.service__area {
  color: var(--color-text-muted);
  margin-right: 0.4em;
}
</style>
