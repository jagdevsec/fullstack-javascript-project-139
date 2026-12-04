import ReactDOM from "react-dom/client";
import { io } from "socket.io-client";

import init from "./init.jsx";
import { initErrorTracking, rootErrorHandlers } from "./sentry.js";

const app = async () => {
  initErrorTracking();
  const root = ReactDOM.createRoot(document.querySelector("#chat"), rootErrorHandlers);
  const socket = io();
  root.render(await init(socket));
};

app();
