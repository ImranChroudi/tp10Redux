import { logout } from "./ActionsCreators";

const loggerMiddleware = (store) => (next) => (action) => {
  const { auth } = store.getState();

  if (!auth.isAuthenticated && action.type !== "CHECK_AUTH" && action.type !== "LOGIN" && action.type !== "LOGOUT") {
    store.dispatch(logout());
  }
  // Continue normal flow
  return next(action);
};

export default loggerMiddleware;
