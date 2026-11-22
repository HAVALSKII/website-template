
import type { SiteConfig } from '~/types/site'

export const siteConfig: SiteConfig = {
  name: 'Website Template',

  description: 'Универсальный шаблон сайтов',

  logo: '',

  navigation: [
    {
      label: 'Главная',
      href: '/',
    },
    {
      label: 'О нас',
      href: '#about',
    },
    {
      label: 'Услуги',
      href: '#services',
    },
    {
      label: 'Контакты',
      href: '#contacts',
    },
  ],

  contacts: {
    phone: '+7 (900) 000-00-00',
    email: 'info@example.ru',
    address: 'Ваш город',
  },
}
