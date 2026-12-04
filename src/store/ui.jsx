import { createContext, useContext } from "react";
import { useStore } from "zustand";
import { createStore } from "zustand/vanilla";

// Estado propio de la interfaz: qué canal está abierto y qué ventana modal se muestra.
// Los datos del servidor (canales y mensajes) los cachea TanStack Query.
export const createUiStore = () =>
  createStore((set) => ({
    currentChannelId: null,
    modal: null,
    setCurrentChannel: (channelId) => set({ currentChannelId: channelId }),
    openModal: (type, channelId = null) => set({ modal: { type, channelId } }),
    closeModal: () => set({ modal: null }),
  }));

const UiStoreContext = createContext(null);

export const UiProvider = ({ store, children }) => (
  <UiStoreContext.Provider value={store}>{children}</UiStoreContext.Provider>
);

export const useUi = (selector) => useStore(useContext(UiStoreContext), selector);
