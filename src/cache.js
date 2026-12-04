// Actualizaciones de la caché de TanStack Query a partir de eventos del servidor.
export const queryKeys = {
  channels: ["channels"],
  messages: ["messages"],
};

// El mismo mensaje puede llegar dos veces (respuesta del POST y evento del socket).
export const addMessage = (queryClient, message) => {
  queryClient.setQueryData(queryKeys.messages, (messages) => {
    if (!messages || messages.some(({ id }) => id === message.id)) {
      return messages;
    }

    return [...messages, message];
  });
};
