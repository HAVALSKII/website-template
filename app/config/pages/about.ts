
import type { PageConfig } from '~/types/page'

export const aboutPage: PageConfig = {
  path: '/about',
  type: 'corporate',
  title: 'О компании',

  seo: {
    title: 'О компании — Website Template',
    description: 'Узнайте больше о нашей компании, опыте и принципах работы.',
  },

  sections: [
    {
      id: 'about-hero',
      type: 'hero',
      variant: 'centered',
      title: 'О нашей компании',
      description: 'Мы создаём качественный сервис и помогаем клиентам решать их задачи.',
    },

    {
      id: 'about-content',
      type: 'about',
      variant: 'default',
      title: 'Кто мы',
      description: 'Наша компания объединяет специалистов, которые стремятся предоставлять качественные услуги. Мы ценим доверие клиентов, ответственный подход и прозрачность на каждом этапе сотрудничества.',
    },

    {
      id: 'about-services',
      type: 'services',
      variant: 'grid',
      title: 'Наши направления',
      description: 'Основные направления нашей деятельности.',
      items: [
        {
          id: 'direction-1',
          title: 'Качество',
          description: 'Ответственный подход к каждой задаче.',
        },
        {
          id: 'direction-2',
          title: 'Надёжность',
          description: 'Соблюдение договорённостей и сроков.',
        },
        {
          id: 'direction-3',
          title: 'Сервис',
          description: 'Внимание к потребностям каждого клиента.',
        },
      ],
    },

    {
      id: 'about-contacts',
      type: 'contacts',
      title: 'Остались вопросы?',
      description: 'Свяжитесь с нами удобным способом.',
      showForm: false,
      showMap: false,
    },
  ],
}
