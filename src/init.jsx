import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import i18next from "i18next";
import { I18nextProvider, initReactI18next } from "react-i18next";

import { addChannel, addMessage, removeChannel, renameChannel } from "./cache.js";
import App from "./components/App";
import resources from "./locales/index.js";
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

  const authStore = createAuthStore();
  const uiStore = createUiStore();
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false, refetchOnWindowFocus: false },
    },
  });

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
            <App />
          </UiProvider>
        </AuthProvider>
      </QueryClientProvider>
    </I18nextProvider>
  );
};

export default init;
