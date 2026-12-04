import { MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";

// Los estilos de Mantine se importan junto al proveedor: las pruebas montan el
// árbol que devuelve init, así que lo importado en index.jsx no les llega.
import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";

const App = () => (
  <MantineProvider>
    <Notifications position="bottom-right" />
    <h1>Hexlet Chat</h1>
  </MantineProvider>
);

export default App;
