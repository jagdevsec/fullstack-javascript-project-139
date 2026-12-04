import { Anchor, AppShell, Container, MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import { useTranslation } from "react-i18next";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";

import ChatPage from "../pages/ChatPage.jsx";
import LoginPage from "../pages/LoginPage.jsx";
import NotFoundPage from "../pages/NotFoundPage.jsx";
import routes from "../routes.js";

// Los estilos de Mantine se importan junto al proveedor: las pruebas montan el
// árbol que devuelve init, así que lo importado en index.jsx no les llega.
import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";

const Header = () => {
  const { t } = useTranslation();

  return (
    <AppShell.Header>
      <Container size="xl" h="100%" display="flex" style={{ alignItems: "center" }}>
        <Anchor component={Link} to={routes.root} c="dark" underline="never" fw={500}>
          {t("appName")}
        </Anchor>
      </Container>
    </AppShell.Header>
  );
};

const App = () => (
  <MantineProvider>
    <Notifications position="bottom-right" />
    <BrowserRouter>
      <AppShell header={{ height: 56 }} padding="md">
        <Header />
        <AppShell.Main>
          <Routes>
            <Route path={routes.root} element={<ChatPage />} />
            <Route path={routes.login} element={<LoginPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </AppShell.Main>
      </AppShell>
    </BrowserRouter>
  </MantineProvider>
);

export default App;
