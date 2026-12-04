// Rutas de la interfaz (react-router).
const routes = {
  root: "/",
  login: "/login",
  signup: "/signup",
};

// Rutas de la API REST: se generan con funciones para no escribirlas a mano.
const apiPath = "/api/v1";

export const apiRoutes = {
  login: () => `${apiPath}/login`,
  signup: () => `${apiPath}/signup`,
  channels: () => `${apiPath}/channels`,
  channel: (id) => `${apiPath}/channels/${id}`,
  messages: () => `${apiPath}/messages`,
};

export default routes;
