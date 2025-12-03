import { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

const RegisterView = () => {
  const [user, setUser] = useState({
    nombre: "",
    email: "",
    password: "",
    idRol: 2, // id del admin por defecto
  });

  const navigate = useNavigate();

  const handleInput = (e) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8080/api/v1/autenticacion/registro", user);
      await Swal.fire({
        icon: "success",
        title: "Usuario registrado correctamente",
        text: "Ahora puedes iniciar sesión",
      });

    // Limpiar el formulario
    setUser({
      nombre: "",
      email: "",
      password: "",
      idRol: 2,
    });

      navigate("/registro");
    } catch (error) {
      console.error(error);
      Swal.fire({
        icon: "error",
        title: "Error al registrarse",
        text: "Verifica los datos e intenta nuevamente",
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-gray-800 p-6">
      <div className="bg-gray-900/90 backdrop-blur-md rounded-2xl shadow-2xl p-10 w-full max-w-md border border-white/30">
        {/* Título */}
        <div className="text-center mb-6">
          <div className="text-6xl mb-2 drop-shadow-lg">➕</div>
          <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-yellow-200 drop-shadow-[0_0_5px_rgba(255,215,0,0.4)]">
            CREAR USUARIO
          </h2>
          <p className="text-gray-400 mt-2 text-sm tracking-wide">
            Completa los datos para crear un nuevo usuario
          </p>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-gray-300 font-semibold mb-1">Nombre</label>
            <input
              type="text"
              name="nombre"
              value={user.nombre}
              onChange={handleInput}
              placeholder="Ej. Toto Alvarez"
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-gray-200 placeholder-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all"
              required
            />
          </div>

          <div>
            <label className="block text-gray-300 font-semibold mb-1">Correo electrónico</label>
            <input
              type="email"
              name="email"
              value={user.email}
              onChange={handleInput}
              placeholder="ejemplo@correo.com"
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-gray-200 placeholder-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all"
              required
            />
          </div>

          <div>
            <label className="block text-gray-300 font-semibold mb-1">Contraseña</label>
            <input
              type="password"
              name="password"
              value={user.password}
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
            Crear Usuario
          </button>

          <button
            type="button"
            onClick={() => navigate("/")}
            className="w-full bg-gray-700 hover:bg-gray-600 text-white font-semibold py-3 rounded-lg shadow-lg hover:shadow-gray-600/40 transition-all duration-200"
          >
            🔙 Volver
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegisterView;
