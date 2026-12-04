import * as Sentry from "@sentry/react";

// El DSN llega por variable de entorno (12 factores): sin él, el colector queda apagado
// y la aplicación funciona igual en desarrollo y en las pruebas.
const dsn = import.meta.env.VITE_SENTRY_DSN;

export const initErrorTracking = () => {
  if (!dsn) {
    return;
  }

  Sentry.init({
    dsn,
    environment: import.meta.env.MODE,
  });
};

// React 19 entrega a createRoot los errores de render; Sentry los registra con su
// árbol de componentes.
export const rootErrorHandlers = {
  onUncaughtError: Sentry.reactErrorHandler(),
  onCaughtError: Sentry.reactErrorHandler(),
  onRecoverableError: Sentry.reactErrorHandler(),
};
