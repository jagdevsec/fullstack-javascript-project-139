import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";

import { fetchChannels, fetchMessages } from "../api.js";
import { useAuth } from "../store/auth.jsx";
import { useUi } from "../store/ui.jsx";

export const queryKeys = {
  channels: ["channels"],
  messages: ["messages"],
};

// Si el servidor ya no acepta el token, se cierra la sesión y PrivateRoute lleva a /login.
const useLogOutOnUnauthorized = (error) => {
  const logOut = useAuth((state) => state.logOut);

  useEffect(() => {
    if (error?.status === 401) {
      logOut();
    }
  }, [error, logOut]);
};

export const useChannels = () => {
  const token = useAuth((state) => state.token);
  const query = useQuery({
    queryKey: queryKeys.channels,
    queryFn: () => fetchChannels(token),
  });
  useLogOutOnUnauthorized(query.error);

  return query;
};

export const useMessages = () => {
  const token = useAuth((state) => state.token);
  const query = useQuery({
    queryKey: queryKeys.messages,
    queryFn: () => fetchMessages(token),
  });
  useLogOutOnUnauthorized(query.error);

  return query;
};

// El canal abierto vive en el store de la interfaz; si aún no se eligió ninguno,
// se muestra el primero de la lista (general).
export const useCurrentChannel = (channels = []) => {
  const currentChannelId = useUi((state) => state.currentChannelId);

  return channels.find(({ id }) => id === currentChannelId) ?? channels[0] ?? null;
};
