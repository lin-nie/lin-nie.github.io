<script setup lang="ts">
import { useLocale } from '../content'

const { content } = useLocale()
</script>

<template>
  <section id="office-hours" class="office">
    <h2 class="office__title">
      <svg class="office__icon" viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
        />
      </svg>
      {{ content.officeHoursTitle }}
    </h2>
    <p v-for="(para, i) in content.officeHours" :key="i" class="office__para" v-html="para"></p>
  </section>
</template>

<style scoped>
.office {
  /* Rose accent shared by the heart icon and the divider. */
  --office-accent: #e0245e;
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 var(--space-3) var(--space-5);
}

/* Accent divider so this section stands out from the academic ones above. */
.office__title {
  font-size: 1.375rem;
  margin: 0 0 var(--space-3);
  padding-top: var(--space-4);
  border-top: 2px solid var(--office-accent);
}

.office__icon {
  width: 1.1em;
  height: 1.1em;
  margin-right: 0.1em;
  vertical-align: -0.15em;
  fill: var(--office-accent);
}

.office__para {
  margin: 0 0 0.6rem;
}
</style>
