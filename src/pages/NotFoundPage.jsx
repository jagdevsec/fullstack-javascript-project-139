import { Anchor, Stack, Text, Title } from "@mantine/core";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

import routes from "../routes.js";

const NotFoundPage = () => {
  const { t } = useTranslation();

  return (
    <Stack align="center" mt="xl" gap="xs">
      <Title order={2}>{t("notFound.title")}</Title>
      <Text c="dimmed">
        {t("notFound.text")}{" "}
        <Anchor component={Link} to={routes.root}>
          {t("notFound.link")}
        </Anchor>
      </Text>
    </Stack>
  );
};

export default NotFoundPage;
