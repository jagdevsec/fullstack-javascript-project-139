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
import { hasLength, isNotEmpty, matchesField, useForm } from "@mantine/form";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";

import { signUp } from "../api.js";
import routes from "../routes.js";
import { useAuth } from "../store/auth.jsx";

// Devuelve el primer error de la lista de validadores, o null si todos pasan.
const firstError =
  (...validators) =>
  (value, values) =>
    validators.reduce((error, validate) => error ?? validate(value, values), null);

const SignupPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const logIn = useAuth((state) => state.logIn);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const form = useForm({
    mode: "uncontrolled",
    validateInputOnBlur: true,
    initialValues: {
      username: "",
      password: "",
      confirmPassword: "",
    },
    validate: {
      username: firstError(
        isNotEmpty(t("validation.required")),
        hasLength({ min: 3, max: 20 }, t("validation.length")),
      ),
      password: firstError(
        isNotEmpty(t("validation.required")),
        hasLength({ min: 6 }, t("validation.passwordLength")),
      ),
      confirmPassword: firstError(
        isNotEmpty(t("validation.required")),
        matchesField("password", t("validation.passwordsMatch")),
      ),
    },
  });

  const handleSubmit = async ({ username, password }) => {
    setError(null);
    setSubmitting(true);
    try {
      const data = await signUp({ username: username.trim(), password });
      logIn(data);
      navigate(routes.root, { replace: true });
    } catch (err) {
      if (err.status === 409) {
        form.setFieldError("username", t("signup.userExists"));
      } else {
        setError(err instanceof TypeError ? "errors.network" : "errors.unknown");
      }
      setSubmitting(false);
    }
  };

  return (
    <Center mih="70vh">
      <Card withBorder shadow="sm" radius="md" padding="xl" w="100%" maw={420}>
        <form onSubmit={form.onSubmit(handleSubmit)} noValidate>
          <Stack>
            <Title order={2} ta="center">
              {t("signup.title")}
            </Title>
            <TextInput
              label={t("signup.username")}
              autoComplete="username"
              required
              key={form.key("username")}
              {...form.getInputProps("username")}
            />
            <PasswordInput
              label={t("signup.password")}
              autoComplete="new-password"
              required
              key={form.key("password")}
              {...form.getInputProps("password")}
            />
            <PasswordInput
              label={t("signup.confirmPassword")}
              autoComplete="new-password"
              required
              key={form.key("confirmPassword")}
              {...form.getInputProps("confirmPassword")}
            />
            {error && (
              <Alert color="red" variant="light" role="alert">
                {t(error)}
              </Alert>
            )}
            <Button type="submit" fullWidth loading={submitting}>
              {t("signup.submit")}
            </Button>
            <Text size="sm" ta="center">
              {t("signup.hasAccount")}{" "}
              <Anchor component={Link} to={routes.login}>
                {t("signup.login")}
              </Anchor>
            </Text>
          </Stack>
        </form>
      </Card>
    </Center>
  );
};

export default SignupPage;
