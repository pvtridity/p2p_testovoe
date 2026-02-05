# Тестовое задание: Приложение событий (Events App)

## Описание задания

Необходимо создать страницу со списком событий с возможностью фильтрации и просмотра детальной информации в модальном окне.

## Технические требования

- **Next.js 14+** с App Router
- **TypeScript**
- **Tailwind CSS** для стилизации
- **React 18+**
- **pnpm** как менеджер пакетов

## Что нужно реализовать

### 1. Страница Events (`/events`)

Создайте страницу, которая отображает список событий из подготовленных данных.

### 2. Список событий

- Отображение всех событий в виде **красивых карточек**
- Каждая карточка должна содержать:
  - Изображение события (используйте `imageUrl` из данных)
  - Название события
  - Краткое описание
  - Категорию
  - Дату
- Список должен быть скроллируемым
- Карточки должны быть визуально привлекательными и хорошо оформленными

### 3. Модальное окно

- При клике на карточку события должно открываться **красивое модальное окно**
- Дизайн модального окна - на ваш вкус, мы оценим ваше чувство стиля и подход к UI
- В модальном окне отображать:
  - Полное изображение события
  - Название события
  - Полное описание (`fullDescription`)
  - Все детали события (дата, место, организатор, цена и т.д.)
- Возможность закрыть модальное окно (клик вне окна, кнопка закрытия, ESC)
- **Плавные переходы и анимации** при открытии/закрытии модального окна (реализуйте через Tailwind CSS)

### 4. Фильтры по категориям

- Реализовать фильтрацию событий по категориям
- Показывать все доступные категории из данных
- При выборе категории фильтровать список событий
- Возможность сбросить фильтр (показать все события)
- Демонстрировать работу с состоянием в React (useState, useMemo и т.д.)

### 5. Изображения

- Используйте изображения из внешних ссылок (`imageUrl` в данных)
- Настройте Next.js Image компонент для работы с внешними изображениями (уже настроено в `next.config.js`)
- Обработайте случаи ошибок загрузки изображений

### 6. Адаптивность для мобильных устройств

- Сайт должен корректно отображаться на мобильных устройствах
- Главное требование: **все должно быть красиво на телефоне**, даже если у разных телефонов разные размеры экранов
- Не обязательно делать идеальную адаптивность для всех возможных размеров, но важно, чтобы интерфейс был удобным и привлекательным на мобильных устройствах
- Используйте Tailwind CSS responsive классы для адаптации под разные экраны

### 7. Анимации и переходы

- Реализуйте **плавные переходы и анимации** для улучшения пользовательского опыта
- Все стили и анимации должны быть реализованы **через Tailwind CSS**
- Используйте Tailwind утилиты для transitions, transforms, animations (например: `transition`, `duration`, `ease-in-out`, `transform`, `hover:scale`, `animate` и т.д.)
- Добавьте анимации для:
  - Появления/исчезновения модального окна
  - Hover эффектов на карточках событий
  - Плавных переходов при фильтрации списка
  - Любых других интерактивных элементов

## Подготовленные данные

Данные о событиях находятся в файле `data/events.ts`. Импортируйте массив `events` для использования.

Типы TypeScript определены в `types/event.ts`. Используйте интерфейс `Event` для типизации.

## Структура проекта

```
p2p_test/
├── app/
│   ├── events/
│   │   └── page.tsx          # Страница событий (нужно реализовать)
│   ├── layout.tsx            # Корневой layout
│   ├── page.tsx              # Главная страница (редирект на /events)
│   └── globals.css           # Глобальные стили
├── components/               # Создайте здесь свои компоненты
├── data/
│   └── events.ts             # Данные о событиях (готово)
├── types/
│   └── event.ts              # Типы TypeScript (готово)
└── ...
```

## Что оценивается

1. **Качество кода**
   - Чистота и читаемость кода
   - Правильное использование TypeScript
   - Соблюдение best practices React/Next.js

2. **Работа с состоянием**
   - Правильное использование React hooks (useState, useMemo, useEffect и т.д.)
   - Оптимизация рендеринга при фильтрации

3. **UI/UX**
   - Внешний вид и стилизация через Tailwind CSS
   - Красота и привлекательность карточек и модальных окон
   - Адаптивность для мобильных устройств (обязательно)
   - Плавные анимации и переходы, реализованные через Tailwind CSS (обязательно)

4. **Функциональность**
   - Корректная работа фильтров
   - Работа модального окна
   - Обработка изображений

## Установка необходимого ПО

Перед началом работы убедитесь, что у вас установлено следующее программное обеспечение:

### 1. Node.js

Установите Node.js версии 18 или выше:
- **Скачать**: https://nodejs.org/
- **Проверить установку**: 
```bash
node --version
```

### 2. pnpm (менеджер пакетов)

Установите pnpm глобально:
```bash
npm install -g pnpm
```

Проверьте установку:
```bash
pnpm --version
```

### 3. TypeScript

TypeScript будет установлен автоматически при установке зависимостей проекта, но если нужна глобальная установка:
```bash
pnpm add -g typescript
```

Проверьте установку:
```bash
tsc --version
```

### 4. Редактор кода (рекомендуется)

Рекомендуется использовать VS Code с расширениями:
- ESLint
- Prettier
- Tailwind CSS IntelliSense

## Инструкции по запуску

1. Установите зависимости проекта:
```bash
pnpm install
```

2. Запустите dev сервер:
```bash
pnpm dev
```

3. Откройте [http://localhost:3000](http://localhost:3000) в браузере

4. Проект автоматически перенаправит на `/events`

## Документация по технологиям

### Next.js

- **Официальная документация**: https://nextjs.org/docs
- **App Router**: https://nextjs.org/docs/app
- **Рouting**: https://nextjs.org/docs/app/building-your-application/routing
- **Image Component**: https://nextjs.org/docs/app/api-reference/components/image
- **Server Components**: https://nextjs.org/docs/app/building-your-application/rendering/server-components

### TypeScript

- **Официальная документация**: https://www.typescriptlang.org/docs/
- **Handbook**: https://www.typescriptlang.org/docs/handbook/intro.html
- **React с TypeScript**: https://react-typescript-cheatsheet.netlify.app/

### Tailwind CSS

- **Официальная документация**: https://tailwindcss.com/docs
- **Utility-First CSS**: https://tailwindcss.com/docs/utility-first
- **Responsive Design**: https://tailwindcss.com/docs/responsive-design
- **Transitions & Animation**: https://tailwindcss.com/docs/transition-property
- **Transforms**: https://tailwindcss.com/docs/transform
- **Hover, Focus & Other States**: https://tailwindcss.com/docs/hover-focus-and-other-states
- **Customization**: https://tailwindcss.com/docs/configuration

### React

- **Официальная документация**: https://react.dev/
- **Hooks API**: https://react.dev/reference/react
- **useState**: https://react.dev/reference/react/useState
- **useEffect**: https://react.dev/reference/react/useEffect
- **useMemo**: https://react.dev/reference/react/useMemo

## Полезные ресурсы

- **Next.js Learn**: https://nextjs.org/learn
- **React Patterns**: https://reactpatterns.com/
- **TypeScript Deep Dive**: https://basarat.gitbook.io/typescript/

## Примечания

- Все необходимые зависимости уже установлены в `package.json`
- Конфигурация Next.js, TypeScript и Tailwind CSS уже настроена
- Данные о событиях готовы к использованию
- Типы TypeScript определены
- Вам нужно реализовать только компоненты и логику страницы

Удачи! 🚀
