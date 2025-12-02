import { Route, Routes } from "react-router-dom";
import PrivateRoute from "./routes/PrivateRoute";
import HomePage from "./pages/HomePage";
import AuthRoutes from "./routes/AuthRoutes";
import LoginPage from "./pages/LoginPage";

function App() {

  return (
    <>
      <Routes>
        <Route element={<PrivateRoute />}>
          <Route path="/" element={<HomePage />}/>
        </Route>
        <Route element={<AuthRoutes />}>
          <Route path="/login" element={<LoginPage />}/>
        </Route>
      </Routes>
    </>
  );
}

export default App;
