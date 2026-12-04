import { Navigate } from "react-router-dom";

import routes from "../routes.js";
import { useAuth } from "../store/auth.jsx";

const PrivateRoute = ({ children }) => {
  const token = useAuth((state) => state.token);

  return token ? children : <Navigate to={routes.login} replace />;
};

export default PrivateRoute;
