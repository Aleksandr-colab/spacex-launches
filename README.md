# Паттерны Reactgit init

[@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react)
Тебе необходимо реализовать страницу со списком запусков SpaceX за 2020 год. Для этого создай репозиторий на GitHub со стеком Vite + React + TypeScript. Для облегчения работы со стилями и компонентами необходимо использовать библиотеку компонентов Mantine.

Макет и библиотека компонентов
Страница должна следовать следующему прототипу:

По клику на кнопку “See more” должно открываться модальное окно:

Для реализации верстки используй библиотеку Mantine:

Документация https://mantine.dev/guides/vite/

Для реализации карточки в списке используй компонент Card с пропсами shadow="sm" padding="md" radius="md" withBorder

API
API списка всех запусков: https://docs.spacexdata.com/#5fc4c846-c373-43df-a10a-e9faf80a8b0a

API, которое нужно использовать:

Чтобы получить список за 2020 год, необходимо передать param “launch_year=2020”.

Для отображения списка тебе понадобятся следующие поля:

launch.links?.mission_patch_small

launch.mission_name

launch.rocket?.rocket_name

Для модального окна:

launch.links?.mission_patch

launch.mission_name

launch.rocket?.rocket_name

launch.details

Комментарии:

необходимо добавить в проект StrictMode;

управление стейтом реализовать через useReducer, а не useState;

модальное окно должно быть реализовано с помощью Portal, а не компонента из Mantine или с помощью сторонней библиотеки;

придерживаться pixel perfect не нужно, макет должен визуально соответствовать скрину;

не забывай про типизацию ответа от сервера, пропсов и т.д.;

необходимо покрыть тестами основные сценарии приложения.
