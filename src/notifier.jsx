import {
  createNotificationsStore,
  hideNotification,
  showNotification,
} from "@mantine/notifications";
import { createContext, useContext } from "react";

// Avisos emergentes (toasts) de Mantine con un store propio por cada inicio de la
// aplicación: así los avisos de un inicio no aparecen en el siguiente.
export const createNotifier = () => {
  const store = createNotificationsStore();

  return {
    store,
    success: (message) => showNotification({ message, color: "green" }, store),
    error: (message, id) => showNotification({ id, message, color: "red" }, store),
    hide: (id) => hideNotification(id, store),
  };
};

const NotifierContext = createContext(null);

export const NotifierProvider = ({ notifier, children }) => (
  <NotifierContext.Provider value={notifier}>{children}</NotifierContext.Provider>
);

export const useNotifier = () => useContext(NotifierContext);
