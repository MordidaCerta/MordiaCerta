import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "../pages/login/Login";
import CadastroFilme from "../pages/cadastroFilme/CadastroFilme";
import CadastroGenero from "../pages/cadastroGenero/CadastroGenero";
import PrivateRoute from "./PrivateRoute";


const Rotas = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/Comidas"
          element={
            <PrivateRoute>
              <CadastroFilme />
            </PrivateRoute>
          }
        />
        <Route
          path="/Categorias"
          element={
            <PrivateRoute>
              <CadastroGenero />
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default Rotas;
