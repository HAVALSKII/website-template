
import type { Component } from 'vue'
import type { PageSection } from '~/types/page'

import HeroSection from '~/components/sections/HeroSection.vue'
import AboutSection from '~/components/sections/AboutSection.vue'
import ServicesSection from '~/components/sections/ServicesSection.vue'
import FaqSection from '~/components/sections/FaqSection.vue'
import ContactsSection from '~/components/sections/ContactsSection.vue'

export const sectionRegistry = {
  hero: HeroSection,
  about: AboutSection,
  services: ServicesSection,
  faq: FaqSection,
  contacts: ContactsSection,
} satisfies Record<PageSection['type'], Component>
