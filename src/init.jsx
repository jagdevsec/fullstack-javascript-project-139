import debug from "debug";
import i18next from "i18next";
import { I18nextProvider, initReactI18next } from "react-i18next";

import App from "./components/App";
import resources from "./locales/index.js";
import { AuthProvider, createAuthStore } from "./store/auth.jsx";

const logSocket = debug("chat:socket");

// El socket llega como parámetro y lo abre el punto de entrada: así quien inicia
// la aplicación controla el recurso externo y puede sustituirlo desde fuera.
const init = async (socket) => {
  const i18n = i18next.createInstance();

  await i18n.use(initReactI18next).init({
    resources,
    lng: "es",
    fallbackLng: "es",
  });

  // Los manejadores de eventos del socket viven aquí, fuera de React.
  socket.on("newMessage", logSocket);

  const authStore = createAuthStore();

  return (
    <I18nextProvider i18n={i18n}>
      <AuthProvider store={authStore}>
        <App />
      </AuthProvider>
    </I18nextProvider>
  );
};

export default init;
