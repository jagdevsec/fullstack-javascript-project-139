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
      "Content-Type": "application/json",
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

export const fetchChannels = (token) => request("GET", "/channels", { token });

export const fetchMessages = (token) => request("GET", "/messages", { token });

export const postMessage = (token, message) =>
  request("POST", "/messages", { token, body: message });
