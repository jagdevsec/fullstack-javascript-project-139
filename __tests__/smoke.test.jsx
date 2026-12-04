// @vitest-environment jsdom
import { describe, expect, test, vi } from "vitest";
import { renderToString } from "react-dom/server";

import init from "../src/init.jsx";

// La verificación de Códica entra por init con su propio socket; esta prueba
// sigue el mismo camino para detectar a tiempo si se rompe ese contrato.
describe("punto de entrada", () => {
  test("init recibe el socket y devuelve el árbol de la aplicación", async () => {
    const socket = { on: vi.fn() };

    const markup = renderToString(await init(socket));

    expect(markup).toContain("Hexlet Chat");
    expect(socket.on).toHaveBeenCalled();
  });
});
