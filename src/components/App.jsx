import { Anchor, AppShell, Button, Container, Group, MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import { useTranslation } from "react-i18next";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";

import ChatPage from "../pages/ChatPage.jsx";
import LoginPage from "../pages/LoginPage.jsx";
import NotFoundPage from "../pages/NotFoundPage.jsx";
import SignupPage from "../pages/SignupPage.jsx";
import routes from "../routes.js";
import { useAuth } from "../store/auth.jsx";
import { useNotifier } from "../notifier.jsx";
import PrivateRoute from "./PrivateRoute.jsx";

// Los estilos de Mantine se importan junto al proveedor: las pruebas montan el
// árbol que devuelve init, así que lo importado en index.jsx no les llega.
import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";

const Header = () => {
  const { t } = useTranslation();
  const token = useAuth((state) => state.token);
  const logOut = useAuth((state) => state.logOut);

  return (
    <AppShell.Header>
      <Container size="xl" h="100%">
        <Group h="100%" justify="space-between">
          <Anchor component={Link} to={routes.root} c="dark" underline="never" fw={500}>
            {t("appName")}
          </Anchor>
          {token && (
            <Button variant="default" size="xs" onClick={logOut}>
              {t("logout")}
            </Button>
          )}
        </Group>
      </Container>
    </AppShell.Header>
  );
};

const App = () => {
  const notifier = useNotifier();

  return (
    <MantineProvider>
      <Notifications position="bottom-right" store={notifier.store} />
      <BrowserRouter>
        <AppShell header={{ height: 56 }} padding="md">
          <Header />
          <AppShell.Main>
            <Routes>
              <Route
                path={routes.root}
                element={
                  <PrivateRoute>
                    <ChatPage />
                  </PrivateRoute>
                }
              />
              <Route path={routes.login} element={<LoginPage />} />
              <Route path={routes.signup} element={<SignupPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </AppShell.Main>
        </AppShell>
      </BrowserRouter>
    </MantineProvider>
  );
};

export default App;
