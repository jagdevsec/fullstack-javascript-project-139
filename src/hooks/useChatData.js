import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

import {
  deleteChannel,
  fetchChannels,
  fetchMessages,
  patchChannel,
  postChannel,
  postMessage,
} from "../api.js";
import { addChannel, addMessage, queryKeys, removeChannel, renameChannel } from "../cache.js";
import { useNotifier } from "../notifier.jsx";
import { cleanText } from "../profanity.js";
import { useAuth } from "../store/auth.jsx";
import { useUi } from "../store/ui.jsx";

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

export const useSendMessage = () => {
  const queryClient = useQueryClient();
  const token = useAuth((state) => state.token);
  const username = useAuth((state) => state.username);

  return useMutation({
    mutationFn: ({ body, channelId }) =>
      postMessage(token, { body: cleanText(body), channelId, username }),
    // El socket también avisará del mensaje; añadirlo aquí evita esperar al evento.
    onSuccess: (message) => addMessage(queryClient, message),
  });
};

export const useAddChannel = () => {
  const { t } = useTranslation();
  const notifier = useNotifier();
  const queryClient = useQueryClient();
  const token = useAuth((state) => state.token);
  const setCurrentChannel = useUi((state) => state.setCurrentChannel);

  return useMutation({
    mutationFn: (name) => postChannel(token, { name: cleanText(name) }),
    // Quien crea el canal pasa directamente a él.
    onSuccess: (channel) => {
      addChannel(queryClient, channel);
      setCurrentChannel(channel.id);
      notifier.success(t("notifications.channelCreated"));
    },
  });
};

export const useRenameChannel = () => {
  const { t } = useTranslation();
  const notifier = useNotifier();
  const queryClient = useQueryClient();
  const token = useAuth((state) => state.token);

  return useMutation({
    mutationFn: ({ id, name }) => patchChannel(token, id, { name: cleanText(name) }),
    onSuccess: (channel) => {
      renameChannel(queryClient, channel);
      notifier.success(t("notifications.channelRenamed"));
    },
  });
};

export const useRemoveChannel = () => {
  const { t } = useTranslation();
  const notifier = useNotifier();
  const queryClient = useQueryClient();
  const token = useAuth((state) => state.token);

  const currentChannelId = useUi((state) => state.currentChannelId);
  const setCurrentChannel = useUi((state) => state.setCurrentChannel);

  return useMutation({
    mutationFn: (id) => deleteChannel(token, id),
    onSuccess: (_data, id) => {
      removeChannel(queryClient, { id });
      if (currentChannelId === id) {
        setCurrentChannel(null);
      }
      notifier.success(t("notifications.channelRemoved"));
    },
  });
};
