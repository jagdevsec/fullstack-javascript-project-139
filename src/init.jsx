import { MutationCache, QueryCache, QueryClient, QueryClientProvider } from "@tanstack/react-query";
import i18next from "i18next";
import { I18nextProvider, initReactI18next } from "react-i18next";

import { addChannel, addMessage, removeChannel, renameChannel } from "./cache.js";
import App from "./components/App";
import resources from "./locales/index.js";
import { NotifierProvider, createNotifier } from "./notifier.jsx";
import { AuthProvider, createAuthStore } from "./store/auth.jsx";
import { UiProvider, createUiStore } from "./store/ui.jsx";

// El socket llega como parámetro y lo abre el punto de entrada: así quien inicia
// la aplicación controla el recurso externo y puede sustituirlo desde fuera.
const init = async (socket) => {
  const i18n = i18next.createInstance();

  // Idioma fijo, sin detección automática: las pruebas automáticas esperan los textos en inglés.
  await i18n.use(initReactI18next).init({
    resources,
    lng: "en",
    fallbackLng: "en",
  });

  const notifier = createNotifier();
  const authStore = createAuthStore();
  const uiStore = createUiStore();
  // Un 401 no se avisa: la sesión se cierra y se vuelve a /login.
  // Un TypeError de fetch significa que no hubo respuesta: la red no está disponible.
  const handleError = (fallbackKey) => (error) => {
    if (error.status === 401) {
      return;
    }
    notifier.error(i18n.t(error instanceof TypeError ? "errors.network" : fallbackKey));
  };

  const queryClient = new QueryClient({
    queryCache: new QueryCache({ onError: handleError("errors.loading") }),
    mutationCache: new MutationCache({ onError: handleError("errors.unknown") }),
    defaultOptions: {
      queries: { retry: false, refetchOnWindowFocus: false },
    },
  });

  // Si se cae la conexión en tiempo real se avisa una sola vez (id fijo, aunque
  // socket.io reintente) y el aviso se quita al reconectar.
  const connectionNoticeId = "connection-lost";
  socket.on("disconnect", () => notifier.error(i18n.t("errors.network"), connectionNoticeId));
  socket.on("connect", () => notifier.hide(connectionNoticeId));

  // Los manejadores de eventos del socket viven aquí, fuera de React: actualizan la
  // caché de TanStack Query y la interfaz se vuelve a pintar sola.
  socket.on("newMessage", (message) => addMessage(queryClient, message));
  socket.on("newChannel", (channel) => addChannel(queryClient, channel));
  socket.on("renameChannel", (channel) => renameChannel(queryClient, channel));
  // Quien estaba en el canal eliminado vuelve al canal por defecto (general).
  socket.on("removeChannel", (payload) => {
    removeChannel(queryClient, payload);
    const { currentChannelId, setCurrentChannel } = uiStore.getState();
    if (currentChannelId === payload.id) {
      setCurrentChannel(null);
    }
  });

  return (
    <I18nextProvider i18n={i18n}>
      <QueryClientProvider client={queryClient}>
        <AuthProvider store={authStore}>
          <UiProvider store={uiStore}>
            <NotifierProvider notifier={notifier}>
              <App />
            </NotifierProvider>
          </UiProvider>
        </AuthProvider>
      </QueryClientProvider>
    </I18nextProvider>
  );
};

export default init;
