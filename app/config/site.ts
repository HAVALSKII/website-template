
import type { SiteConfig } from '~/types/site'

export const siteConfig: SiteConfig = {
  name: 'AG Studio',
  description: 'Разработка современных сайтов для бизнеса',
  logo: '/images/brand/logo-horizontal.svg',

  navigation: [
    { label: 'Главная', href: '/' },
    { label: 'Услуги', href: '/#services-main' },
    { label: 'Портфолио', href: '/#gallery-main' },
    { label: 'О нас', href: '/#about-main' },
    { label: 'Контакты', href: '/#contacts-main' },
  ],

  contacts: {
    phone: '+7 (920) 026-91-80',
    email: 'ag-studioweb@yandex.ru',
    address: 'Нижний Новгород',
  },
}
