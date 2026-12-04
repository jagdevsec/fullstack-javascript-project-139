import { ActionIcon, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

import { useSendMessage } from "../../hooks/useChatData.js";

const MessageForm = ({ channelId }) => {
  const { t } = useTranslation();
  const inputRef = useRef(null);
  const sendMessage = useSendMessage();
  const form = useForm({
    mode: "controlled",
    initialValues: { body: "" },
  });

  useEffect(() => {
    inputRef.current?.focus();
  }, [channelId]);

  const handleSubmit = ({ body }) => {
    const text = body.trim();
    if (!text || sendMessage.isPending) {
      return;
    }

    // Si la red falla, el texto se queda en el campo para poder reintentar.
    sendMessage.mutate(
      { body: text, channelId },
      {
        onSuccess: () => {
          form.reset();
          inputRef.current?.focus();
        },
      },
    );
  };

  const isEmpty = form.values.body.trim() === "";

  return (
    <form onSubmit={(event) => form.onSubmit(handleSubmit)(event)}>
      <TextInput
        ref={inputRef}
        aria-label={t("messages.new")}
        placeholder={t("messages.placeholder")}
        autoComplete="off"
        rightSection={
          <ActionIcon
            type="submit"
            variant="subtle"
            aria-label={t("messages.send")}
            disabled={isEmpty}
            loading={sendMessage.isPending}
          >
            ➤
          </ActionIcon>
        }
        key={form.key("body")}
        {...form.getInputProps("body")}
        // Después de getInputProps, que trae su propio `error` y lo sobrescribiría.
        error={sendMessage.isError ? t("messages.sendError") : null}
      />
    </form>
  );
};

export default MessageForm;
