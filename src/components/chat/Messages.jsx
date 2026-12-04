import { Box, Divider, ScrollArea, Stack, Text } from "@mantine/core";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

import MessageForm from "./MessageForm.jsx";

const Messages = ({ channel, messages }) => {
  const { t } = useTranslation();
  const viewportRef = useRef(null);

  // Al llegar mensajes nuevos o cambiar de canal, se muestra el último.
  useEffect(() => {
    const viewport = viewportRef.current;
    viewport?.scrollTo({ top: viewport.scrollHeight });
  }, [messages.length, channel?.id]);

  return (
    <Box h="100%" display="flex" style={{ flexDirection: "column" }}>
      <Box p="md">
        <Text fw={700} truncate="end">
          # {channel?.name}
        </Text>
        <Text size="sm" c="dimmed">
          {t("messages.count", { count: messages.length })}
        </Text>
      </Box>
      <Divider />
      <ScrollArea style={{ flex: 1 }} p="md" viewportRef={viewportRef}>
        <Stack gap="xs">
          {messages.map(({ id, username, body }) => (
            <Text key={id} style={{ wordBreak: "break-word" }}>
              <b>{username}</b>: {body}
            </Text>
          ))}
        </Stack>
      </ScrollArea>
      <Box p="md">
        <MessageForm channelId={channel?.id} />
      </Box>
    </Box>
  );
};

export default Messages;
