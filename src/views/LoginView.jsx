import { useState } from "react";
import { loginUser } from "../services/authService";
import Swal from "sweetalert2";
import jwtDecode from "jwt-decode";

const LoginView = () => {
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  });

  const handleInput = (e) => {
    const { name, value } = e.target;
    setCredentials({ ...credentials, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await loginUser(credentials);
      localStorage.setItem("token", data.data);

      const decoded = jwtDecode(data.data);
      localStorage.setItem("rol", decoded.role);

      await Swal.fire({
        icon: "success",
        title: "Bienvenido!",
        text: "Inicio de sesión exitoso",
      });

      window.location.href = "/";
    } catch (error) {
      console.error(error);
      Swal.fire({
        icon: "error",
        title: "Credenciales incorrectas",
        text: "Verifica tu correo o contraseña",
      });
    }
  };

  return (
    // fondo de pantalla
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-gray-800">
      {/* Tarjeta centrada con el contenido */}
      <div className="bg-gray-900/90 backdrop-blur-md rounded-2xl shadow-2xl p-10 w-full max-w-md border border-white/30">
        {/* Logo + Título */}
        <div className="text-center mb-6">
          <div className="text-6xl mb-2 drop-shadow-lg">🎬</div>
          <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-yellow-200 drop-shadow-[0_0_5px_rgba(255,215,0,0.4)]">
            CALIFICAR PELÍCULAS
          </h2>
          <p className="text-gray-400 mt-2 text-sm tracking-wide">
            Inicia sesión para continuar
          </p>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-gray-300 font-semibold mb-1">
              Correo electrónico
            </label>
            <input
              type="email"
              name="email"
              value={credentials.email}
              onChange={handleInput}
              placeholder="ejemplo@correo.com"
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-gray-200 placeholder-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all"
              required
            />
          </div>

          <div>
            <label className="block text-gray-300 font-semibold mb-1">
              Contraseña
            </label>
            <input
              type="password"
              name="password"
              value={credentials.password}
              onChange={handleInput}
              placeholder="********"
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-gray-200 placeholder-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg shadow-lg hover:shadow-red-700/40 transition-all duration-200"
          >
            Iniciar Sesión
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginView;
