import {
  Alert,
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
import { isNotEmpty, useForm } from "@mantine/form";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";

import { logIn as requestLogIn } from "../api.js";
import routes from "../routes.js";
import { useAuth } from "../store/auth.jsx";

const getErrorKey = (error) => {
  if (error.status === 401) {
    return "login.invalidCredentials";
  }
  if (error instanceof TypeError) {
    return "errors.network";
  }

  return "errors.unknown";
};

const LoginPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const logIn = useAuth((state) => state.logIn);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const form = useForm({
    mode: "uncontrolled",
    initialValues: {
      username: "",
      password: "",
    },
    // Sin `required`: Mantine añadiría un asterisco a la etiqueta ("Password *").
    validate: {
      username: isNotEmpty(t("validation.required")),
      password: isNotEmpty(t("validation.required")),
    },
  });

  const handleSubmit = async (values) => {
    setError(null);
    setSubmitting(true);
    try {
      const data = await requestLogIn(values);
      logIn(data);
      navigate(routes.root, { replace: true });
    } catch (err) {
      setError(getErrorKey(err));
      setSubmitting(false);
    }
  };

  const invalid = error === "login.invalidCredentials";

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
              key={form.key("username")}
              {...form.getInputProps("username")}
              error={form.errors.username ?? invalid}
            />
            <PasswordInput
              label={t("login.password")}
              autoComplete="current-password"
              key={form.key("password")}
              {...form.getInputProps("password")}
              error={form.errors.password ?? invalid}
            />
            {error && (
              <Alert color="red" variant="light" role="alert">
                {t(error)}
              </Alert>
            )}
            <Button type="submit" fullWidth loading={submitting}>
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
