import {
  ActionIcon,
  Stack,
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
      // El "#" va en su propio elemento, sin espacio literal: así el texto "# nombre"
      // solo aparece una vez en pantalla (en la cabecera del canal abierto).
      aria-label={`# ${channel.name}`}
      label={
        <Text inherit truncate="end">
          <Text span inherit mr={4}>
            #
          </Text>
          {channel.name}
        </Text>
      }
      active={active}
      variant="filled"
      onClick={() => setCurrentChannel(channel.id)}
      flex={1}
      miw={0}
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
    <Stack h="100%" gap={0}>
      <Group justify="space-between" p="md" wrap="nowrap">
        <Text fw={700}>{t("channels.title")}</Text>
        <ActionIcon variant="outline" size="sm" onClick={() => openModal("adding")}>
          {t("channels.add")}
        </ActionIcon>
      </Group>
      <ScrollArea flex={1} mih={0} px="xs" scrollbars="y">
        {channels.map((channel) => (
          <ChannelItem
            key={channel.id}
            channel={channel}
            active={channel.id === currentChannel?.id}
          />
        ))}
      </ScrollArea>
    </Stack>
  );
};

export default ChannelList;
