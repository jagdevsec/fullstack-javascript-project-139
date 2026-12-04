import { Button, Group, Modal, Text } from "@mantine/core";
import { useTranslation } from "react-i18next";

import {
  useAddChannel,
  useChannels,
  useRemoveChannel,
  useRenameChannel,
} from "../../hooks/useChatData.js";
import { useUi } from "../../store/ui.jsx";
import ChannelNameForm from "./ChannelNameForm.jsx";

const networkErrorKey = "errors.network";

const AddChannel = ({ channelNames, onClose }) => {
  const { t } = useTranslation();
  const addChannel = useAddChannel();

  return (
    <ChannelNameForm
      takenNames={channelNames}
      submitting={addChannel.isPending}
      error={addChannel.isError ? t(networkErrorKey) : null}
      onCancel={onClose}
      onSubmit={(name) => addChannel.mutate(name, { onSuccess: onClose })}
    />
  );
};

const RenameChannel = ({ channel, channelNames, onClose }) => {
  const { t } = useTranslation();
  const renameChannel = useRenameChannel();

  return (
    <ChannelNameForm
      initialName={channel.name}
      takenNames={channelNames}
      submitting={renameChannel.isPending}
      error={renameChannel.isError ? t(networkErrorKey) : null}
      onCancel={onClose}
      onSubmit={(name) => renameChannel.mutate({ id: channel.id, name }, { onSuccess: onClose })}
    />
  );
};

const RemoveChannel = ({ channel, onClose }) => {
  const { t } = useTranslation();
  const removeChannel = useRemoveChannel();

  return (
    <>
      <Text>{t("modals.confirmRemove")}</Text>
      {removeChannel.isError && (
        <Text c="red" size="sm" mt="xs" role="alert">
          {t(networkErrorKey)}
        </Text>
      )}
      <Group justify="flex-end" mt="md">
        <Button variant="default" onClick={onClose} disabled={removeChannel.isPending}>
          {t("modals.cancel")}
        </Button>
        <Button
          color="red"
          data-autofocus
          loading={removeChannel.isPending}
          onClick={() => removeChannel.mutate(channel.id, { onSuccess: onClose })}
        >
          {t("modals.removeSubmit")}
        </Button>
      </Group>
    </>
  );
};

const modals = {
  adding: { title: "modals.add", Component: AddChannel },
  renaming: { title: "modals.rename", Component: RenameChannel },
  removing: { title: "modals.remove", Component: RemoveChannel },
};

const ChannelModals = () => {
  const { t } = useTranslation();
  const modal = useUi((state) => state.modal);
  const closeModal = useUi((state) => state.closeModal);
  const { data: channels = [] } = useChannels();

  const config = modal ? modals[modal.type] : null;
  const channel = channels.find(({ id }) => id === modal?.channelId);
  // Al renombrar, el nombre actual del propio canal sigue siendo válido.
  const channelNames = channels.filter(({ id }) => id !== channel?.id).map(({ name }) => name);

  return (
    <Modal opened={Boolean(config)} onClose={closeModal} title={config && t(config.title)} centered>
      {config && (
        <config.Component channel={channel} channelNames={channelNames} onClose={closeModal} />
      )}
    </Modal>
  );
};

export default ChannelModals;
