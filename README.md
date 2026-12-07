# Chat en tiempo real

[![hexlet-check](https://github.com/jagdevsec/fullstack-javascript-project-139/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/jagdevsec/fullstack-javascript-project-139/actions)
[![ci](https://github.com/jagdevsec/fullstack-javascript-project-139/actions/workflows/ci.yml/badge.svg)](https://github.com/jagdevsec/fullstack-javascript-project-139/actions/workflows/ci.yml)

Chat por canales al estilo de Slack, hecho con React. Los mensajes y los cambios en los canales llegan al instante a todas las personas conectadas por WebSocket, sin recargar la página.

**Demo:** https://fullstack-javascript-project-139-l261.onrender.com

> La demo corre en el plan gratuito de Render: si lleva un rato sin visitas, la primera carga tarda entre 30 y 60 segundos. El servidor guarda los datos en memoria, así que se reinician con cada arranque.

![Canal general con varios mensajes](docs/screenshots/chat.png)

## Funcionalidades

- **Registro e inicio de sesión** con token; la sesión se conserva al recargar la página.
- **Mensajes en tiempo real** en cada canal.
- **Canales:** crear, renombrar y eliminar, con nombre único de 3 a 20 caracteres. Si alguien elimina el canal en el que estás, vuelves al canal general.
- **Filtro de palabras malsonantes** en mensajes y nombres de canal.
- **Avisos** al crear, renombrar o eliminar un canal y cuando se pierde la conexión. Si un mensaje no se pudo enviar, el texto se queda en el campo para reintentar.
- **Textos en i18next** (inglés y español).
- **Seguimiento de errores** del navegador con Sentry.

| Inicio de sesión | Nuevo canal |
| --- | --- |
| ![Formulario de inicio de sesión](docs/screenshots/login.png) | ![Ventana para añadir un canal](docs/screenshots/add-channel.png) |

![Menú para renombrar o eliminar un canal](docs/screenshots/channel-menu.png)

## Stack

| Área | Tecnologías |
| --- | --- |
| Interfaz | [React 19](https://react.dev/), [Mantine](https://mantine.dev/) (componentes, formularios y notificaciones), React Router |
| Estado y datos | [TanStack Query](https://tanstack.com/query) para los datos del servidor, [Zustand](https://zustand.docs.pmnd.rs/) para la sesión y la interfaz |
| Tiempo real | [Socket.IO](https://socket.io/) y la API REST de [@hexlet/chat-server](https://www.npmjs.com/package/@hexlet/chat-server) |
| Herramientas | [Vite](https://vite.dev/), Vitest, oxlint, oxfmt, GitHub Actions |
| Operación | [Render](https://render.com/), [Sentry](https://sentry.io/) |

## Cómo está hecho

- **El socket actualiza la caché, no los componentes.** Los eventos de Socket.IO (`newMessage`, `newChannel`, `renameChannel`, `removeChannel`) se manejan fuera de React, en `src/init.jsx`, y escriben en la caché de TanStack Query. La interfaz se vuelve a pintar sola y no hay estado duplicado.
- **Cada tipo de estado en su sitio.** Lo que viene del servidor (canales y mensajes) vive en TanStack Query; lo que es del cliente (sesión, canal abierto, ventana modal activa) vive en dos stores pequeños de Zustand.
- **Arranque con dependencias inyectadas.** `init(socket)` recibe el socket y crea los stores y el cliente de consultas en cada arranque, sin estado global a nivel de módulo. Eso permite montar la aplicación en las pruebas con un socket falso.
- **Errores en un solo lugar.** Los fallos de red y de la API pasan por un manejador común que muestra el aviso; un 401 cierra la sesión y lleva a la pantalla de inicio.

```text
src/
  init.jsx        arranque: i18n, stores, caché y eventos del socket
  api.js          llamadas a la API REST
  cache.js        actualizaciones de la caché de TanStack Query
  hooks/          consultas y mutaciones del chat
  store/          sesión e interfaz (Zustand)
  pages/          inicio de sesión, registro, chat y 404
  components/     canales, mensajes y ventanas modales
  locales/        textos en inglés y español
__tests__/        pruebas con Vitest
```

## Instalación

Requisitos: Node.js 24 o superior, npm y make.

```bash
git clone https://github.com/jagdevsec/fullstack-javascript-project-139.git
cd fullstack-javascript-project-139
make install
```

## Uso

```bash
make develop   # servidor de la API (puerto 5001) + Vite (http://localhost:5002)
make build     # compila el frontend en dist/
make start     # sirve dist/ y la API con @hexlet/chat-server
make test      # pruebas (Vitest)
make lint      # oxlint + oxfmt
```

En desarrollo, Vite redirige `/api` y `/socket.io` al servidor del puerto 5001.

### Seguimiento de errores

Los errores se envían a [Sentry](https://sentry.io/) (o a Bugsink, compatible con el mismo SDK) si se define `VITE_SENTRY_DSN` al compilar; ver `.env.example`. Sin esa variable el colector no se activa.

---

<details>
<summary>Pruebas automáticas de Códica</summary>

Las pruebas se ejecutan en cada commit. El archivo `.github/workflows/hexlet-check.yml` es el responsable de ejecutarlas: no lo elimine ni lo renombre, y no cambie el nombre del repositorio.

</details>

## Acerca de Códica

Este repositorio es uno de los proyectos del programa [Desarrollo Fullstack con JavaScript](https://app.codica.la/programs/fullstack-javascript) de [Códica](https://app.codica.la/), una escuela de programación con práctica, apoyo de mentores y proyectos reales.
