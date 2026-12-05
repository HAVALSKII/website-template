
import type { PageConfig } from '~/types/page'

export const homePage: PageConfig = {
  path: '/',
  type: 'landing',
  title: 'Главная',

  seo: {
    title: 'Ремонт бытовой техники — Website Template',
    description: 'Профессиональный ремонт бытовой техники. Быстро, качественно и с гарантией.',
  },

  sections: [
    {
      id: 'hero-main',
      type: 'hero',
      variant: 'split',
      title: 'Ремонт бытовой техники',
      description: 'Профессиональный ремонт с гарантией качества. Оставьте заявку, и мы свяжемся с вами.',
      image: '/images/1671156031_1-bigfoto-name-p-kukhnya-krupnim-planom-1.jpg',
      button: {
        label: 'Оставить заявку',
        href: '#contacts-main',
      },
    },

    {
      id: 'about-main',
      type: 'about',
      title: 'О нашей компании',
      description: 'Мы специализируемся на ремонте бытовой техники. Наша задача — обеспечить качественный сервис, прозрачные условия и удобство для каждого клиента.',
      variant: 'default',
      image: '/images/1671156031_1-bigfoto-name-p-kukhnya-krupnim-planom-1.jpg',
    },

    {
      id: 'services-main',
      type: 'services',
      title: 'Наши услуги',
      description: 'Выполняем ремонт различных видов бытовой техники.',
      variant: 'grid',
      items: [
        {
          id: 'service-1',
          title: 'Ремонт микроволновок',
          description: 'Диагностика и устранение неисправностей микроволновых печей.',
          image: '/images/1671156031_1-bigfoto-name-p-kukhnya-krupnim-planom-1.jpg',
        },
        {
          id: 'service-2',
          title: 'Ремонт духовых шкафов',
          description: 'Ремонт электрических духовых шкафов и замена компонентов.',
          image: '/images/1671156031_1-bigfoto-name-p-kukhnya-krupnim-planom-1.jpg',
        },
        {
          id: 'service-3',
          title: 'Ремонт варочных панелей',
          description: 'Обслуживание и ремонт электрических и индукционных панелей.',
          image: '/images/1671156031_1-bigfoto-name-p-kukhnya-krupnim-planom-1.jpg',
        },
      ],
    },

    {
      id: 'faq-main',
      type: 'faq',
      title: 'Часто задаваемые вопросы',
      items: [
        {
          id: 'faq-1',
          question: 'Сколько стоит ремонт?',
          answer: 'Стоимость зависит от типа неисправности и необходимых запчастей. Точная цена определяется после диагностики.',
        },
        {
          id: 'faq-2',
          question: 'Предоставляется ли гарантия?',
          answer: 'Условия гарантии согласовываются перед выполнением ремонтных работ.',
        },
        {
          id: 'faq-3',
          question: 'Как оставить заявку?',
          answer: 'Свяжитесь с нами по телефону или воспользуйтесь формой обратной связи.',
        },
      ],
    },

    {
      id: 'contacts-main',
      type: 'contacts',
      title: 'Свяжитесь с нами',
      description: 'Ответим на ваши вопросы и поможем подобрать удобное время.',
      showForm: true,
      showMap: false,
    },
  ],
}
