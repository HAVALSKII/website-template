import type { PageConfig } from '~/types/page'

import { homePage } from './home'
import { aboutPage } from './about'
import { servicesPage } from './services'
import { landingPage } from './services/landing'
import { corporatePage } from './services/corporate'
import { ecommercePage } from './services/ecommerce'

export const pages: PageConfig[] = [
  homePage,
  aboutPage,
  servicesPage,
  landingPage,
  corporatePage,
  ecommercePage,
]
