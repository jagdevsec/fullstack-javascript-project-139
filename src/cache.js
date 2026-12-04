// Actualizaciones de la caché de TanStack Query a partir de respuestas y eventos del
// servidor. La misma entidad puede llegar dos veces (respuesta HTTP y evento del
// socket), así que cada función es idempotente.
export const queryKeys = {
  channels: ["channels"],
  messages: ["messages"],
};

const appendUnique = (items, item) => {
  if (!items || items.some(({ id }) => id === item.id)) {
    return items;
  }

  return [...items, item];
};

export const addMessage = (queryClient, message) => {
  queryClient.setQueryData(queryKeys.messages, (messages) => appendUnique(messages, message));
};

export const addChannel = (queryClient, channel) => {
  queryClient.setQueryData(queryKeys.channels, (channels) => appendUnique(channels, channel));
};

export const renameChannel = (queryClient, channel) => {
  queryClient.setQueryData(queryKeys.channels, (channels) =>
    channels?.map((item) => (item.id === channel.id ? { ...item, ...channel } : item)),
  );
};

// Al eliminar un canal también se eliminan sus mensajes.
export const removeChannel = (queryClient, { id }) => {
  queryClient.setQueryData(queryKeys.channels, (channels) =>
    channels?.filter((channel) => channel.id !== id),
  );
  queryClient.setQueryData(queryKeys.messages, (messages) =>
    messages?.filter(({ channelId }) => channelId !== id),
  );
};
