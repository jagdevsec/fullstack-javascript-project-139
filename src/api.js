// Cliente mínimo de la API REST del servidor del chat.
export class ApiError extends Error {
  constructor(status) {
    super(`Request failed with status ${status}`);
    this.name = "ApiError";
    this.status = status;
  }
}

export const request = async (method, path, { token, body } = {}) => {
  const response = await fetch(`/api/v1${path}`, {
    method,
    headers: {
      // Fastify rechaza un Content-Type JSON sin cuerpo (p. ej. en DELETE).
      ...(body ? { "Content-Type": "application/json" } : {}),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    throw new ApiError(response.status);
  }

  return response.json();
};

export const logIn = (credentials) => request("POST", "/login", { body: credentials });

export const signUp = (credentials) => request("POST", "/signup", { body: credentials });

export const fetchChannels = (token) => request("GET", "/channels", { token });

export const fetchMessages = (token) => request("GET", "/messages", { token });

export const postMessage = (token, message) =>
  request("POST", "/messages", { token, body: message });

export const postChannel = (token, channel) =>
  request("POST", "/channels", { token, body: channel });

export const patchChannel = (token, id, channel) =>
  request("PATCH", `/channels/${id}`, { token, body: channel });

export const deleteChannel = (token, id) => request("DELETE", `/channels/${id}`, { token });
