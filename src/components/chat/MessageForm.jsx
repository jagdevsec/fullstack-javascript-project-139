import { ActionIcon, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { useTranslation } from "react-i18next";

// El envío de mensajes se implementa en el siguiente paso.
const MessageForm = () => {
  const { t } = useTranslation();
  const form = useForm({
    mode: "uncontrolled",
    initialValues: { body: "" },
  });

  return (
    <form onSubmit={form.onSubmit(() => {})}>
      <TextInput
        aria-label={t("messages.new")}
        placeholder={t("messages.placeholder")}
        autoComplete="off"
        rightSection={
          <ActionIcon type="submit" variant="subtle" aria-label={t("messages.send")}>
            ➤
          </ActionIcon>
        }
        key={form.key("body")}
        {...form.getInputProps("body")}
      />
    </form>
  );
};

export default MessageForm;
