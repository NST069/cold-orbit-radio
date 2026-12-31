# Cold Orbit Radio — Web Frontend

Веб-интерфейс Cold Orbit Radio. Frontend — отдельный репозиторий единого продукта; backend и инфраструктура находятся в [cold-orbit-radio_core](https://github.com/NST069/cold-orbit-radio_core).

## Возможности

- Now Playing и информация о радиостанции.
- HTML audio player с volume / mute controls.
- Audio visualizer.
- История воспроизведения.
- Radio closed state.
- DJ Feed из Nostr relays.
- Mood-aware UI.

## Stack

- React `^19.2.3`
- TypeScript `^5.9.3`
- Mantine `^9.9.2`
- Tabler Icons
- Framer Motion `^15.0.3`
- `nostr-tools ^2.27.0`
- CRACO 7.1 + React Scripts 5.0.1

## Локальная разработка

```bash
npm install
npm start
```

Другие scripts:

```bash
npm run build
npm test
npm run lint
```

В `package.json` задан development proxy `http://localhost:8081`; сверяй локальный backend endpoint и `.env` при разработке.

## Environment

Скопировать `.env.example` в `.env` и задать значения:

| Variable | Назначение |
|---|---|
| `REACT_APP_ENDPOINT` | Base URL публичного backend API; ожидается Nginx API base с маршрутом `/api` |
| `REACT_APP_RADIOSTREAM_ENDPOINT` | URL Icecast stream через Nginx |
| `REACT_APP_RADIO_CLOSED` | Переключение closed-radio view |
| `REACT_APP_NOSTR_NPUB` | Nostr public key DJ account в npub формате |
| `REACT_APP_NOSTR_RELAYS` | Comma-separated список Nostr relay URLs |

Не добавлять private keys и другие секреты в frontend environment: `REACT_APP_*` переменные попадают в клиентский bundle.

## Backend integration

Frontend использует Rotation API:

- Radio info: `GET /`.
- Now Playing: `GET /now-playing`.
- Playback history: `GET /history`.

На публичном gateway запросы идут через `/api/`; Nginx проксирует их к Rotation и добавляет внутренний `/api/v1/` prefix. Точное значение `REACT_APP_ENDPOINT` должно соответствовать deployment URL.

`useRadio` загружает radio info, now-playing и history совместно примерно раз в 10 секунд. При временной ошибке сохраняется последняя успешно загруженная информация.

Аудио воспроизводится не через REST API, а отдельным URL `REACT_APP_RADIOSTREAM_ENDPOINT`.

## DJ Feed / Nostr

- Frontend использует `SimplePool` из `nostr-tools`.
- Author задаётся через `REACT_APP_NOSTR_NPUB`.
- Relays задаются через `REACT_APP_NOSTR_RELAYS`.
- Подписка читает kind `1` и ограничивает выборку последними событиями.
- Posts дедуплицируются и сортируются по времени публикации.
- Track metadata и `t` tags используются при отображении DJ posts.

DJ Feed читает Nostr relays напрямую. Это отдельный поток от HTTP API Rotation.

## Документация всей системы

Frontend и backend — единый продукт. Общие схемы, контуры, описание сервисов и event flows находятся в [backend documentation](https://github.com/NST069/cold-orbit-radio_core/tree/main/docs):

- [Architecture](https://github.com/NST069/cold-orbit-radio_core/blob/main/docs/ARCHITECTURE.md)
- [Services](https://github.com/NST069/cold-orbit-radio_core/blob/main/docs/SERVICES.md)
- [Event flows](https://github.com/NST069/cold-orbit-radio_core/blob/main/docs/EVENT_FLOWS.md)
- [Roadmap](https://github.com/NST069/cold-orbit-radio_core/blob/main/docs/ROADMAP.md)
