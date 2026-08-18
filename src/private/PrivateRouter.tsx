import { Navigate, Route } from "react-router-dom";
import Dashboard from "./Dashboard";
import RoutesWithNoFound from "../components/RoutesWithNoFound/RoutesWithNoFound";

const PrivateRouter = () => {
  return (
    <RoutesWithNoFound>
      <Route path="/" element={<Navigate to={"/dashboard"} />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </RoutesWithNoFound>
  );
};

export default PrivateRouter;
