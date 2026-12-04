import {
  Anchor,
  Button,
  Card,
  Center,
  PasswordInput,
  Stack,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

import routes from "../routes.js";

const LoginPage = () => {
  const { t } = useTranslation();
  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      username: "",
      password: "",
    },
  });

  // El envío al servidor se implementa en el siguiente paso.
  const handleSubmit = () => {};

  return (
    <Center mih="70vh">
      <Card withBorder shadow="sm" radius="md" padding="xl" w="100%" maw={420}>
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack>
            <Title order={2} ta="center">
              {t("login.title")}
            </Title>
            <TextInput
              label={t("login.username")}
              autoComplete="username"
              required
              key={form.key("username")}
              {...form.getInputProps("username")}
            />
            <PasswordInput
              label={t("login.password")}
              autoComplete="current-password"
              required
              key={form.key("password")}
              {...form.getInputProps("password")}
            />
            <Button type="submit" fullWidth>
              {t("login.submit")}
            </Button>
            <Text size="sm" ta="center">
              {t("login.noAccount")}{" "}
              <Anchor component={Link} to={routes.signup}>
                {t("login.signup")}
              </Anchor>
            </Text>
          </Stack>
        </form>
      </Card>
    </Center>
  );
};

export default LoginPage;
