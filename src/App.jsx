import { Routes, Route, Navigate } from "react-router-dom";
import HomeView from "./views/HomeView";
import LoginView from "./views/LoginView";
import RegisterView from "./views/RegisterView";
import PeliculasCrearView from "./views/PeliculasCrearView";
import PeliculasEditarView from "./views/PeliculasEditarView";

function App() {
  const rol = localStorage.getItem("rol");

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">

      <Routes>
        <Route path="/" element={<HomeView />} />

        <Route path="/login" element={<LoginView />} />

        <Route
          path="/registro"
          element={rol === "admin" ? <RegisterView /> : <Navigate to="/" />}
        />

        <Route
          path="/crear-pelicula"
          element={rol === "admin" ? <PeliculasCrearView /> : <Navigate to="/" />}
        />

        <Route
          path="/editar/:id"
          element={rol === "admin" ? <PeliculasEditarView /> : <Navigate to="/" />}
        />
      </Routes>

    </div>
  );
}

export default App;
