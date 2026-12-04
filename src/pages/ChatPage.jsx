import { Alert, Center, Grid, Loader, Paper } from "@mantine/core";
import { useTranslation } from "react-i18next";

import ChannelList from "../components/chat/ChannelList.jsx";
import Messages from "../components/chat/Messages.jsx";
import ChannelModals from "../components/modals/ChannelModals.jsx";
import { useChannels, useCurrentChannel, useMessages } from "../hooks/useChatData.js";

const ChatPage = () => {
  const { t } = useTranslation();
  const channelsQuery = useChannels();
  const messagesQuery = useMessages();
  const currentChannel = useCurrentChannel(channelsQuery.data);

  if (channelsQuery.isPending || messagesQuery.isPending) {
    return (
      <Center h="60vh">
        <Loader aria-label={t("loading")} />
      </Center>
    );
  }

  if (channelsQuery.isError || messagesQuery.isError) {
    return (
      <Alert color="red" variant="light" role="alert">
        {t("errors.loading")}
      </Alert>
    );
  }

  const channelMessages = messagesQuery.data.filter(
    ({ channelId }) => channelId === currentChannel?.id,
  );

  return (
    <Paper withBorder radius="md" h="calc(100vh - 56px - 2 * var(--mantine-spacing-md))">
      <Grid gutter={0} h="100%" styles={{ inner: { height: "100%" } }}>
        <Grid.Col span={{ base: 4, md: 3 }} h="100%" bg="gray.0">
          <ChannelList channels={channelsQuery.data} currentChannel={currentChannel} />
        </Grid.Col>
        <Grid.Col span={{ base: 8, md: 9 }} h="100%">
          <Messages channel={currentChannel} messages={channelMessages} />
        </Grid.Col>
      </Grid>
      <ChannelModals />
    </Paper>
  );
};

export default ChatPage;
