import { BrowserRouter, Navigate, Route } from "react-router-dom";
import Login from "./public/Login";
import { PrivateGuard } from "./guard/PrivateGuard";
import PrivateRouter from "./private/PrivateRouter";
import RoutesWithNoFound from "./components/RoutesWithNoFound/RoutesWithNoFound";

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <RoutesWithNoFound>
        <Route path="/" element={<Navigate to={"/login"} />} />
        <Route path="/login" element={<Login />} />
        <Route element={<PrivateGuard />}>
          <Route path="/private/*" element={<PrivateRouter />} />
        </Route>
      </RoutesWithNoFound>
    </BrowserRouter>
  );
};
