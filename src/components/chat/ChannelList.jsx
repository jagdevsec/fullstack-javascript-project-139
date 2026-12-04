import { Box, NavLink, ScrollArea, Text } from "@mantine/core";
import { useTranslation } from "react-i18next";

import { useUi } from "../../store/ui.jsx";

const ChannelList = ({ channels, currentChannel }) => {
  const { t } = useTranslation();
  const setCurrentChannel = useUi((state) => state.setCurrentChannel);

  return (
    <Box h="100%" display="flex" style={{ flexDirection: "column" }}>
      <Text fw={700} p="md">
        {t("channels.title")}
      </Text>
      <ScrollArea style={{ flex: 1 }} px="xs">
        {channels.map((channel) => (
          <NavLink
            key={channel.id}
            component="button"
            type="button"
            label={`# ${channel.name}`}
            active={channel.id === currentChannel?.id}
            variant="filled"
            onClick={() => setCurrentChannel(channel.id)}
          />
        ))}
      </ScrollArea>
    </Box>
  );
};

export default ChannelList;
