# Aplicación Chat App

[![hexlet-check](https://github.com/jagdevsec/fullstack-javascript-project-139/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/jagdevsec/fullstack-javascript-project-139/actions)
[![ci](https://github.com/jagdevsec/fullstack-javascript-project-139/actions/workflows/ci.yml/badge.svg)](https://github.com/jagdevsec/fullstack-javascript-project-139/actions/workflows/ci.yml)

Construye una aplicación en tiempo real con React utilizando AJAX, REST, websockets, React (con hooks) + Zustand + TanStack Query + @mantine/form.

Proyecto de aprendizaje de Códica: https://app.codica.la/programs/fullstack-javascript
Así debería funcionar: https://files.hexlet.app/a/t5ihxq

## Demo

Aplicación desplegada: [https://fullstack-javascript-project-139-l261.onrender.com](https://fullstack-javascript-project-139-l261.onrender.com)

## Stack

- React + [Vite](https://vite.dev/)
- [Mantine](https://mantine.dev/) (componentes, formularios y notificaciones)
- [TanStack Query](https://tanstack.com/query) y [Zustand](https://zustand.docs.pmnd.rs/)
- [Socket.IO](https://socket.io/) y la API REST de [@hexlet/chat-server](https://www.npmjs.com/package/@hexlet/chat-server)
- [i18next](https://www.i18next.com/)
- Vitest, oxlint y oxfmt

## Instalación

Requisitos: Node.js 24 o superior y npm.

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

Vite redirige `/api` y `/socket.io` al servidor del puerto 5001.

### Seguimiento de errores

Los errores se envían a [Sentry](https://sentry.io/) (o a Bugsink, compatible con el mismo SDK) si se define `VITE_SENTRY_DSN` al compilar; ver `.env.example`. Sin esa variable el colector no se activa.

---

<details>
<summary>Pruebas automáticas de Códica</summary>

Las pruebas se ejecutan en cada commit. El archivo `.github/workflows/hexlet-check.yml` es el responsable de ejecutarlas: no lo elimine ni lo renombre, y no cambie el nombre del repositorio.

</details>

## Acerca de Códica

[Códica](https://app.codica.la/) es una escuela de programación: programas de aprendizaje propios con práctica, apoyo de mentores y proyectos reales que quedan en su currículum. Este repositorio es uno de esos proyectos.
