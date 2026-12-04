import { Title } from "@mantine/core";
import { useTranslation } from "react-i18next";

// La página del chat se completará en los siguientes pasos.
const ChatPage = () => {
  const { t } = useTranslation();

  return <Title order={2}>{t("chat.title")}</Title>;
};

export default ChatPage;
