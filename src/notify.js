import { notifications } from "@mantine/notifications";

// Avisos emergentes (toasts) de Mantine. Funcionan fuera de React mientras
// <Notifications /> esté montado en App.
export const notifySuccess = (message) => notifications.show({ message, color: "green" });

export const notifyError = (message, id) => notifications.show({ id, message, color: "red" });

export const hideNotification = (id) => notifications.hide(id);
