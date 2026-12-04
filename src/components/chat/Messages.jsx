import { Box, Divider, ScrollArea, Stack, Text } from "@mantine/core";
import { useTranslation } from "react-i18next";

import MessageForm from "./MessageForm.jsx";

const Messages = ({ channel, messages }) => {
  const { t } = useTranslation();

  return (
    <Box h="100%" display="flex" style={{ flexDirection: "column" }}>
      <Box p="md">
        <Text fw={700}># {channel?.name}</Text>
        <Text size="sm" c="dimmed">
          {t("messages.count", { count: messages.length })}
        </Text>
      </Box>
      <Divider />
      <ScrollArea style={{ flex: 1 }} p="md">
        <Stack gap="xs">
          {messages.map(({ id, username, body }) => (
            <Text key={id} style={{ wordBreak: "break-word" }}>
              <b>{username}</b>: {body}
            </Text>
          ))}
        </Stack>
      </ScrollArea>
      <Box p="md">
        <MessageForm />
      </Box>
    </Box>
  );
};

export default Messages;
