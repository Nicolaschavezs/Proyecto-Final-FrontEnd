import { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";

const PeliculasCrearView = () => {
  const navigate = useNavigate();

  const [pelicula, setPelicula] = useState({
    nombre: "",
    anioLanzamiento: "",
    sinopsis: "",
    idCategoria: "",
  });

  const handleInput = (e) => {
    const { name, value } = e.target;

    if (name === "anioLanzamiento" && value && !/^\d*$/.test(value)) return;
    if (name === "nombre" && value.length > 200) return;
    if (name === "sinopsis" && value.length > 1000) return;

    setPelicula({ ...pelicula, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    try {
      await axios.post(
        "http://localhost:8080/api/v1/peliculas/crear",
        {
          nombre: pelicula.nombre,
          anioLanzamiento: pelicula.anioLanzamiento,
          sinopsis: pelicula.sinopsis,
          idCategoria: parseInt(pelicula.idCategoria),
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      Swal.fire("✔ Creada", "La película se creó correctamente", "success");

      // Limpiar formulario
      setPelicula({
        nombre: "",
        anioLanzamiento: "",
        sinopsis: "",
        idCategoria: "",
      });

      navigate("/");
    } catch (error) {
      console.error(error);
      Swal.fire("Error", "No se pudo crear la película.", "error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-gray-800 p-6">
      <div className="bg-gray-900/90 backdrop-blur-md rounded-2xl shadow-2xl p-10 w-full max-w-md border border-white/30">
        
        {/* Título */}
        <div className="text-center mb-6">
          <div className="text-6xl mb-2 drop-shadow-lg">➕</div>
          <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-yellow-200 drop-shadow-[0_0_5px_rgba(255,215,0,0.4)]">
            CREAR PELÍCULA
          </h2>
          <p className="text-gray-400 mt-2 text-sm tracking-wide">
            Completa los datos para registrar una nueva película
          </p>
        </div>

        {/* Formulario */}
        <form onSubmit={handleSubmit} className="space-y-6">

          <div>
            <label className="block text-gray-300 font-semibold mb-1">Nombre</label>
            <input
              type="text"
              name="nombre"
              value={pelicula.nombre}
              onChange={handleInput}
              placeholder="Ej. Titanic"
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-gray-200 placeholder-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all"
              required
            />
          </div>

          <div>
            <label className="block text-gray-300 font-semibold mb-1">Año de lanzamiento</label>
            <input
              type="text"
              name="anioLanzamiento"
              value={pelicula.anioLanzamiento}
              onChange={handleInput}
              placeholder="Ej. 1997"
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-gray-200 placeholder-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all"
              required
            />
          </div>

          <div>
            <label className="block text-gray-300 font-semibold mb-1">Sinopsis</label>
            <textarea
              name="sinopsis"
              value={pelicula.sinopsis}
              onChange={handleInput}
              placeholder="Breve descripción de la película..."
              rows={4}
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 text-gray-200 placeholder-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all"
              required
            ></textarea>
          </div>

          <div>
            <label className="block text-gray-300 font-semibold mb-1">Categoría</label>
            <select
              name="idCategoria"
              value={pelicula.idCategoria}
              onChange={handleInput}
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
            className="w-full bg-yellow-600 hover:bg-yellow-500 text-black font-semibold py-3 rounded-lg shadow-lg hover:shadow-yellow-400/40 transition-all duration-200"
          >
            💾 Guardar Película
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

export default PeliculasCrearView;
