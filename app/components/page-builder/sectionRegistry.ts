
import type { Component } from 'vue'
import type { PageSection } from '~/types/page'

import HeroSection from '~/components/sections/HeroSection.vue'
import AboutSection from '~/components/sections/AboutSection.vue'
import ServicesSection from '~/components/sections/ServicesSection.vue'
import FaqSection from '~/components/sections/FaqSection.vue'
import ContactsSection from '~/components/sections/ContactsSection.vue'
import GallerySection from '~/components/sections/GallerySection.vue'
import ReviewsSection from '~/components/sections/ReviewsSection.vue'
import AdvantagesSection from '~/components/sections/AdvantagesSection.vue'
import ProcessSection from '~/components/sections/ProcessSection.vue'
import StatsSection from '~/components/sections/StatsSection.vue'
import CtaSection from '~/components/sections/CtaSection.vue'
import ArticlesSection from '~/components/sections/ArticlesSection.vue'

export const sectionRegistry = {
  hero: HeroSection,
  about: AboutSection,
  services: ServicesSection,
  faq: FaqSection,
  gallery: GallerySection,
  reviews: ReviewsSection,
  advantages: AdvantagesSection,
  process: ProcessSection,
  stats: StatsSection,
  articles: ArticlesSection,
  cta: CtaSection,
  contacts: ContactsSection,
} satisfies Record<PageSection['type'], Component>
