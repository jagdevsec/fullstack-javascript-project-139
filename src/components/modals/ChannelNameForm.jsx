import { Button, Group, TextInput } from "@mantine/core";
import { hasLength, useForm } from "@mantine/form";
import { useTranslation } from "react-i18next";

// Formulario común para añadir y renombrar canales. Enter y el botón envían igual,
// porque ambos disparan el submit del formulario.
const ChannelNameForm = ({
  initialName = "",
  takenNames,
  onSubmit,
  onCancel,
  submitting,
  error,
}) => {
  const { t } = useTranslation();
  const form = useForm({
    mode: "uncontrolled",
    initialValues: { name: initialName },
    validate: {
      name: (value) =>
        hasLength({ min: 3, max: 20 }, t("validation.length"))(value) ??
        (takenNames.includes(value.trim()) ? t("validation.unique") : null),
    },
  });

  return (
    <form onSubmit={form.onSubmit(({ name }) => onSubmit(name.trim()))}>
      <TextInput
        label={t("channels.name")}
        data-autofocus
        autoComplete="off"
        key={form.key("name")}
        {...form.getInputProps("name")}
        error={form.errors.name ?? error}
      />
      <Group justify="flex-end" mt="md">
        <Button variant="default" onClick={onCancel} disabled={submitting}>
          {t("modals.cancel")}
        </Button>
        <Button type="submit" loading={submitting}>
          {t("modals.submit")}
        </Button>
      </Group>
    </form>
  );
};

export default ChannelNameForm;
