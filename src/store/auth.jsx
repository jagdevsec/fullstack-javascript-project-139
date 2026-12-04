import { createContext, useContext } from "react";
import { useStore } from "zustand";
import { persist } from "zustand/middleware";
import { createStore } from "zustand/vanilla";

// El store se crea en init, no a nivel de módulo: cada arranque de la aplicación
// tiene el suyo y no queda estado global entre ejecuciones.
export const createAuthStore = () =>
  createStore(
    persist(
      (set) => ({
        token: null,
        username: null,
        logIn: ({ token, username }) => set({ token, username }),
        logOut: () => set({ token: null, username: null }),
      }),
      { name: "hexlet-chat-auth" },
    ),
  );

const AuthStoreContext = createContext(null);

export const AuthProvider = ({ store, children }) => (
  <AuthStoreContext.Provider value={store}>{children}</AuthStoreContext.Provider>
);

export const useAuth = (selector) => useStore(useContext(AuthStoreContext), selector);
