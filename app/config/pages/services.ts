
import type { PageConfig } from '~/types/page'

export const servicesPage: PageConfig = {
  path: '/services',
  type: 'corporate',
  title: 'Услуги',

  seo: {
    title: 'Услуги AG Studio — разработка сайтов для бизнеса',
    description: 'Разработка лендингов, корпоративных сайтов и интернет-магазинов. Подбираем решения под задачи бизнеса и создаём современные сайты.',
  },

  sections: [
    {
      id: 'services-hero',
      type: 'hero',
      variant: 'centered',
      title: 'Разработка сайтов для вашего бизнеса',
      description: 'Создаём современные сайты, которые помогают представить компанию, привлечь клиентов и развивать бизнес.',
    },

    {
      id: 'services-list',
      type: 'services',
      title: 'Наши услуги',
      description: 'Выберите подходящий формат сайта в зависимости от задач и особенностей вашего бизнеса.',
      variant: 'grid',
      items: [
        {
          id: 'service-landing',
          title: 'Лендинги',
          description: 'Одностраничные сайты для презентации продукта, услуги или отдельного коммерческого предложения.',
          image: '/images/portfolio/premium.webp',
          href: '/services/landing',
        },
        {
          id: 'service-corporate',
          title: 'Корпоративные сайты',
          description: 'Многостраничные сайты для компаний с информацией об услугах, направлениях деятельности и преимуществах.',
          image: '/images/portfolio/corporate.webp',
          href: '/services/corporate',
        },
        {
          id: 'service-ecommerce',
          title: 'Интернет-магазины',
          description: 'Сайты с каталогом товаров, структурированными категориями и возможностью организации онлайн-продаж.',
          image: '/images/portfolio/ecommerce.webp',
          href: '/services/ecommerce',
        },
      ],
    },

    {
      id: 'services-advantages',
      type: 'advantages',
      title: 'Что вы получаете',
      description: 'Учитываем не только внешний вид, но и технические особенности будущего сайта.',
      items: [
        {
          id: 'service-advantage-1',
          title: 'Индивидуальный дизайн',
          description: 'Визуальная концепция с учётом особенностей бизнеса и целевой аудитории.',
        },
        {
          id: 'service-advantage-2',
          title: 'Адаптивная разработка',
          description: 'Корректное отображение сайта на смартфонах, планшетах и компьютерах.',
        },
        {
          id: 'service-advantage-3',
          title: 'SEO-основа',
          description: 'Продуманная структура страниц и техническая подготовка к поисковой индексации.',
        },
        {
          id: 'service-advantage-4',
          title: 'Современные технологии',
          description: 'Поддерживаемая архитектура и возможность дальнейшего развития проекта.',
        },
      ],
    },

    {
      id: 'services-process',
      type: 'process',
      title: 'Как проходит разработка',
      description: 'Последовательно проходим все этапы создания сайта.',
      items: [
        {
          id: 'service-process-1',
          title: 'Обсуждение задачи',
          description: 'Изучаем бизнес, цели проекта и требования к будущему сайту.',
        },
        {
          id: 'service-process-2',
          title: 'Проектирование',
          description: 'Формируем структуру и пользовательские сценарии.',
        },
        {
          id: 'service-process-3',
          title: 'Дизайн и разработка',
          description: 'Создаём визуальную концепцию и реализуем функциональность.',
        },
        {
          id: 'service-process-4',
          title: 'Проверка и запуск',
          description: 'Тестируем адаптивность, исправляем ошибки и подготавливаем сайт к публикации.',
        },
      ],
    },

    {
      id: 'services-faq',
      type: 'faq',
      title: 'Часто задаваемые вопросы',
      items: [
        {
          id: 'services-faq-1',
          question: 'Сколько стоит разработка сайта?',
          answer: 'Стоимость зависит от типа сайта, объёма работ, дизайна и необходимой функциональности. Точную стоимость определяем после обсуждения проекта.',
        },
        {
          id: 'services-faq-2',
          question: 'Сколько времени занимает разработка?',
          answer: 'Сроки зависят от сложности проекта и объёма работ. Предварительные сроки согласовываем после определения требований.',
        },
        {
          id: 'services-faq-3',
          question: 'Можно ли заказать только дизайн?',
          answer: 'Да. Можно обсудить разработку отдельного дизайн-макета или создание сайта под ключ.',
        },
        {
          id: 'services-faq-4',
          question: 'Можно ли дорабатывать сайт после запуска?',
          answer: 'Да. Архитектуру проекта можно развивать и дополнять новыми возможностями.',
        },
      ],
    },

    {
      id: 'services-cta',
      type: 'cta',
      title: 'Не знаете, какой сайт подойдёт вашему бизнесу?',
      description: 'Расскажите о своей задаче. Поможем определить подходящий формат и обсудим проект.',
      variant: 'dark',
      align: 'center',
      button: {
        label: 'Обсудить проект',
        href: '/#contact-form',
      },
      secondaryButton: {
        label: 'Портфолио',
        href: '/#gallery-main',
      },
    },
  ],
}
