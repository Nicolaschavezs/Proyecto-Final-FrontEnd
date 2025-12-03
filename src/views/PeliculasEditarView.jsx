import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";

const PeliculasEditarView = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [nombre, setNombre] = useState("");
  const [anioLanzamiento, setAnioLanzamiento] = useState("");
  const [sinopsis, setSinopsis] = useState("");
  const [idCategoria, setIdCategoria] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
      return;
    }

    if (id) {
      obtenerPeliculaPorId(token);
    }
  }, [id, navigate]);

  // Cargar película por ID
  const obtenerPeliculaPorId = async (token) => {
    try {
      const response = await axios.get(
        `http://localhost:8080/api/v1/peliculas/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const peli = response.data.data;
      setNombre(peli.nombre);
      setAnioLanzamiento(peli.anioLanzamiento);
      setSinopsis(peli.sinopsis);
      setIdCategoria(peli.categoria?.idCategoria?.toString() || "");
    } catch (error) {
      console.error("Error cargando película:", error);
      Swal.fire("Error", "No se pudo cargar la película.", "error");
    }
  };

  const actualizarPelicula = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    try {
      await axios.put(
        `http://localhost:8080/api/v1/peliculas/actualizar/${id}`,
        {
          nombre,
          anioLanzamiento,
          sinopsis,
          idCategoria: parseInt(idCategoria), // enviar número de categoria
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      Swal.fire(
        "✔ Editado",
        "La película fue actualizada correctamente.",
        "success"
      );
      navigate("/");
    } catch (error) {
      console.error("Error actualizando película:", error);
      Swal.fire("Error", "No se pudo actualizar la película.", "error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-gray-800 p-6">
      <div className="bg-gray-900/90 backdrop-blur-md rounded-2xl shadow-2xl p-10 w-full max-w-md border border-white/30">
        <div className="text-center mb-6">
          <div className="text-6xl mb-2 drop-shadow-lg">✏️</div>
          <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-yellow-200 drop-shadow-[0_0_5px_rgba(255,215,0,0.4)]">
            EDITAR PELÍCULA
          </h2>
          <p className="text-gray-400 mt-2 text-sm tracking-wide">
            Modifica los datos de la película y guarda los cambios
          </p>
        </div>

        <form onSubmit={actualizarPelicula} className="space-y-6">
          <div>
            <label className="block text-gray-300 font-semibold mb-1">Nombre</label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              maxLength={200}
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-gray-200 placeholder-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all"
              required
            />
          </div>

          <div>
            <label className="block text-gray-300 font-semibold mb-1">Año de lanzamiento</label>
            <input
              type="text"
              value={anioLanzamiento}
              onChange={(e) => setAnioLanzamiento(e.target.value)}
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-gray-200 placeholder-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all"
            />
          </div>

          <div>
            <label className="block text-gray-300 font-semibold mb-1">Sinopsis</label>
            <textarea
              value={sinopsis}
              onChange={(e) => setSinopsis(e.target.value)}
              rows={4}
              maxLength={1000}
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-gray-200 placeholder-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all"
            ></textarea>
          </div>

          <div>
            <label className="block text-gray-300 font-semibold mb-1">Categoría</label>
            <select
              value={idCategoria}
              onChange={(e) => setIdCategoria(e.target.value)}
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all"
              required
            >
              <option value="">--- Selecciona categoría ---</option>
              <option value="1">Ciencia Ficción</option>
              <option value="2">Drama Romántico</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-lg shadow-lg hover:shadow-red-700/40 transition-all duration-200"
          >
            💾 Guardar Cambios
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

export default PeliculasEditarView;
