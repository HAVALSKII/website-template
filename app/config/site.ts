import type { SiteConfig } from '~/types/site'

export const siteConfig: SiteConfig = {
  name: 'Website Template',
  description: 'Универсальный шаблон сайтов',
  logo: '/images/brand/logo-horizontal.svg',
  navigation: [
    { label: 'Главная', href: '/' },
    { label: 'О нас', href: '/#about-main' },
    { label: 'Услуги', href: '/#services-main' },
    { label: 'Контакты', href: '/#contacts-main' },
  ],
  contacts: {
    phone: '+7 (900) 000-00-00',
    email: 'info@example.ru',
    address: 'Ваш город',
  },
}