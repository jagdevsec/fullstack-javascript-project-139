import {
  ActionIcon,
  Box,
  Group,
  Menu,
  NavLink,
  ScrollArea,
  Text,
  VisuallyHidden,
} from "@mantine/core";
import { useTranslation } from "react-i18next";

import { useUi } from "../../store/ui.jsx";

const ChannelItem = ({ channel, active }) => {
  const { t } = useTranslation();
  const setCurrentChannel = useUi((state) => state.setCurrentChannel);
  const openModal = useUi((state) => state.openModal);

  const link = (
    <NavLink
      component="button"
      type="button"
      label={`# ${channel.name}`}
      active={active}
      variant="filled"
      onClick={() => setCurrentChannel(channel.id)}
      styles={{ label: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } }}
      style={{ flex: 1, minWidth: 0 }}
    />
  );

  if (!channel.removable) {
    return link;
  }

  return (
    <Group gap={0} wrap="nowrap">
      {link}
      <Menu position="bottom-end" withinPortal>
        <Menu.Target>
          <ActionIcon variant={active ? "filled" : "subtle"} color="gray" size="lg" radius={0}>
            <span aria-hidden="true">▾</span>
            <VisuallyHidden>{t("channels.manage")}</VisuallyHidden>
          </ActionIcon>
        </Menu.Target>
        <Menu.Dropdown>
          <Menu.Item onClick={() => openModal("removing", channel.id)}>
            {t("channels.remove")}
          </Menu.Item>
          <Menu.Item onClick={() => openModal("renaming", channel.id)}>
            {t("channels.rename")}
          </Menu.Item>
        </Menu.Dropdown>
      </Menu>
    </Group>
  );
};

const ChannelList = ({ channels, currentChannel }) => {
  const { t } = useTranslation();
  const openModal = useUi((state) => state.openModal);

  return (
    <Box h="100%" display="flex" style={{ flexDirection: "column" }}>
      <Group justify="space-between" p="md" wrap="nowrap">
        <Text fw={700}>{t("channels.title")}</Text>
        <ActionIcon variant="outline" size="sm" onClick={() => openModal("adding")}>
          {t("channels.add")}
        </ActionIcon>
      </Group>
      <ScrollArea style={{ flex: 1 }} px="xs">
        {channels.map((channel) => (
          <ChannelItem
            key={channel.id}
            channel={channel}
            active={channel.id === currentChannel?.id}
          />
        ))}
      </ScrollArea>
    </Box>
  );
};

export default ChannelList;
