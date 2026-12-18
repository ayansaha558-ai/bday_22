import { HashRouter } from "react-router-dom";
import AppRoutes from "./app/routes/AppRoutes";

export default function App() {
  return (
    <HashRouter>
      <AppRoutes />
    </HashRouter>
  );
}
