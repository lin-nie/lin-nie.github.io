<script setup lang="ts">
import { ref } from 'vue'
import { useLocale } from '../content'
import profilePhotoPro from '../assets/profile-photo-pro.jpg'
import profilePhotoEasterEgg from '../assets/profile-photo.jpg'
import { affiliationLogos, affiliationLogoScale } from '../content/affiliationLinks'
import { socialIcons } from '../content/socialLinks'

const { content } = useLocale()
const showEasterEgg = ref(false)
</script>

<template>
  <section class="profile">
    <div class="profile__layout">
      <div class="profile__photo-wrap">
        <div class="profile__photo-frame" @click="showEasterEgg = !showEasterEgg">
          <div class="profile__photo-flip" :class="{ 'profile__photo-flip--flipped': showEasterEgg }">
            <img class="profile__photo profile__photo--front" :src="profilePhotoPro" :alt="content.profile.name" />
            <img class="profile__photo profile__photo--back" :src="profilePhotoEasterEgg" :alt="content.profile.name" />
          </div>
          <span class="profile__photo-hint">{{ content.profile.easterEggHint }}</span>
        </div>
        <p class="profile__caption">
          {{ showEasterEgg ? content.profile.easterEggPhotoCaption : content.profile.photoCaption }}
        </p>
        <p v-if="showEasterEgg" class="profile__caption profile__caption--subtitle">
          {{ content.profile.easterEggPhotoSubtitle }}
        </p>

        <div class="profile__socials">
          <a
            v-for="icon in socialIcons"
            :key="icon.key"
            class="profile__social-icon"
            :href="icon.href"
            target="_blank"
            rel="noopener"
            :style="{ '--brand-color': icon.brandColor }"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="icon.path" /></svg>
            <span class="profile__social-hint">{{ content.profile.socialHints[icon.key] }}</span>
          </a>
        </div>
        <p class="profile__cv-note" v-html="content.profile.cvNote"></p>
      </div>

      <div class="profile__main">
        <h1 class="profile__name">{{ content.profile.name }}</h1>
        <p class="profile__degree">{{ content.profile.degree }}</p>

        <p class="profile__bio" v-html="content.profile.bio"></p>
        <p class="profile__bio" v-html="content.profile.researchStatement"></p>
      </div>
    </div>

    <p class="profile__internship-note" v-html="content.profile.internshipNote"></p>

    <div class="profile__affiliations">
      <div v-for="a in content.profile.affiliations" :key="a.name" class="profile__affiliation-item">
        <div class="profile__affiliation-logo-box">
          <img
            class="profile__affiliation-logo"
            :src="affiliationLogos[a.logoKey]"
            :alt="a.name"
            :style="{ '--logo-scale': affiliationLogoScale[a.logoKey] ?? 1 }"
          />
        </div>
        <span class="profile__affiliation-role">{{ a.role }}<template v-if="a.period"><br />{{ a.period }}</template></span>
      </div>
    </div>

    <dl class="profile__contact">
      <div class="profile__contact-row">
        <dt>{{ content.profile.contact.addressJpLabel }}</dt>
        <dd>{{ content.profile.contact.addressJp }}</dd>
      </div>
      <div class="profile__contact-row">
        <dt>{{ content.profile.contact.addressUsLabel }}</dt>
        <dd>{{ content.profile.contact.addressUs }}</dd>
      </div>
      <div class="profile__contact-row">
        <dt>Email</dt>
        <dd>
          <a :href="`mailto:${content.profile.contact.email}`">{{ content.profile.contact.email }}</a>
          {{ content.profile.contact.emailUtokyoTag }}
          {{ content.profile.contact.emailAndWord }}
          <a :href="`mailto:${content.profile.contact.emailCmu}`">{{ content.profile.contact.emailCmu }}</a>
          {{ content.profile.contact.emailCmuTag }}
        </dd>
      </div>
      <div class="profile__contact-row">
        <dt>Web</dt>
        <dd><a href="https://lin-nie.github.io/" target="_blank" rel="noopener">{{ content.profile.contact.web }}</a></dd>
      </div>
    </dl>
  </section>
</template>

<style scoped>
.profile {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: var(--space-5) var(--space-3);
}

.profile__layout {
  display: flex;
  gap: var(--space-4);
  align-items: flex-start;
}

.profile__main {
  flex: 1;
  min-width: 0;
}

.profile__photo-wrap {
  flex-shrink: 0;
  width: 16rem;
}

.profile__photo-frame {
  position: relative;
  cursor: pointer;
  aspect-ratio: 1 / 1;
  perspective: 1600px;
}

.profile__photo-flip {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 0.7s cubic-bezier(0.4, 0.2, 0.2, 1);
}

.profile__photo-flip--flipped {
  transform: rotateY(180deg);
}

.profile__photo {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 10px;
  display: block;
  backface-visibility: hidden;
}

.profile__photo--back {
  transform: rotateY(180deg);
}

.profile__photo-hint {
  position: absolute;
  inset: auto 0 0.6rem 0;
  margin: 0 auto;
  width: fit-content;
  max-width: calc(100% - 1.2rem);
  padding: 0.3rem 0.7rem;
  border-radius: 1rem;
  background: rgba(0, 0, 0, 0.65);
  color: #fff;
  font-size: 0.72rem;
  text-align: center;
  white-space: nowrap;
  opacity: 0;
  transform: translateY(4px);
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
  pointer-events: none;
}

.profile__photo-frame:hover .profile__photo-hint {
  opacity: 1;
  transform: translateY(0);
}

.profile__name {
  font-size: 2rem;
  margin: 0 0 0.25rem;
  text-align: center;
}

.profile__degree {
  margin: 0 0 0.5rem;
  color: var(--color-text-muted);
  font-weight: 700;
  font-size: 1rem;
}

.profile__caption {
  margin: 0.5rem 0 0;
  color: var(--color-text-muted);
  text-align: center;
}

.profile__caption--subtitle {
  margin-top: 0.15rem;
  font-size: 0.8rem;
  font-style: italic;
}

.profile__socials {
  display: flex;
  justify-content: center;
  gap: 0.6rem;
  margin: 1rem 0 0;
}

.profile__social-icon {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 50%;
  background: var(--color-text-muted);
  transition:
    background-color 0.2s ease,
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.profile__social-hint {
  position: absolute;
  bottom: calc(100% + 0.5rem);
  left: 50%;
  transform: translate(-50%, 4px);
  padding: 0.25rem 0.6rem;
  border-radius: 1rem;
  background: rgba(0, 0, 0, 0.75);
  color: #fff;
  font-size: 0.68rem;
  font-weight: 400;
  white-space: nowrap;
  opacity: 0;
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
  pointer-events: none;
}

.profile__social-icon:hover .profile__social-hint {
  opacity: 1;
  transform: translate(-50%, 0);
}

.profile__social-icon svg {
  width: 1.1rem;
  height: 1.1rem;
  fill: #fff;
  transition: transform 0.2s ease;
}

.profile__social-icon:hover {
  background: var(--brand-color);
  transform: translateY(-3px) scale(1.08);
  box-shadow: 0 6px 14px -4px var(--brand-color);
}

.profile__social-icon:hover svg {
  transform: scale(1.1);
}

.profile__social-icon:active {
  transform: translateY(-1px) scale(1.02);
}

.profile__cv-note {
  margin: 0.6rem 0 0;
  font-size: 0.8rem;
  text-align: center;
  color: var(--color-text-muted);
  white-space: nowrap;
}

.profile__bio {
  margin: var(--space-3) 0;
}

.profile__contact {
  display: grid;
  grid-template-columns: auto 1fr;
  row-gap: 0.5rem;
  column-gap: var(--space-3);
  margin: var(--space-4) 0 0;
}

.profile__contact-row {
  display: contents;
}

.profile__contact dt {
  color: var(--color-text-muted);
}

.profile__contact dd {
  margin: 0;
}

.profile__internship-note {
  margin: var(--space-4) 0 0;
  text-align: center;
  font-size: 1.1rem;
  font-weight: 700;
  color: #c0392b;
}

.profile__affiliations {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-4) var(--space-2);
  margin-top: var(--space-4);
  padding-top: var(--space-3);
  border-top: 1px solid var(--color-border);
}

.profile__affiliation-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  /* Share one row on desktop; wrap to rows of three on phones. */
  flex: 1 1 0;
  min-width: 6.5rem;
  max-width: 8.75rem;
}

.profile__affiliation-logo-box {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 7.25rem;
  height: 3.625rem;
  margin-bottom: 0.5rem;
}

.profile__affiliation-logo {
  max-width: calc(100% * var(--logo-scale, 1));
  max-height: calc(100% * var(--logo-scale, 1));
  width: auto;
  height: auto;
  object-fit: contain;
}

.profile__affiliation-role {
  font-size: 0.7rem;
  word-break: keep-all;
  overflow-wrap: anywhere;
  color: var(--color-text-muted);
}

@media (max-width: 42rem) {
  .profile__layout {
    flex-direction: column;
  }

  .profile__photo-wrap {
    width: 12rem;
  }

  .profile__contact {
    grid-template-columns: 1fr;
    row-gap: 0.15rem;
  }

  .profile__contact-row {
    display: block;
    margin-bottom: 0.5rem;
  }

  .profile__contact dt {
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }
}

/* PDF/print engines often ignore backface-visibility, which made the back
   photo show through with the front caption. Print only the visible face. */
@media print {
  .profile__photo-flip,
  .profile__photo--back {
    transform: none;
    transition: none;
  }

  .profile__photo-flip:not(.profile__photo-flip--flipped) .profile__photo--back,
  .profile__photo-flip--flipped .profile__photo--front,
  .profile__photo-hint {
    display: none;
  }
}
</style>
