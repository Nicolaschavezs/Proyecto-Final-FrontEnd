import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const HomeView = () => {
  const navigate = useNavigate();
  const [rol, setRol] = useState(null);
  const [peliculas, setPeliculas] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [peliculaSeleccionada, setPeliculaSeleccionada] = useState(null);
  const [puntaje, setPuntaje] = useState(5);

  useEffect(() => {
    const storedRol = localStorage.getItem("rol");
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    setRol(storedRol);
    obtenerPeliculas(token);
  }, [navigate]);

  const obtenerPeliculas = async (token) => {
    try {
      const response = await axios.get(
        "http://localhost:8080/api/v1/peliculas/listar",
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const peliculasOrdenadas = (response.data.data || []).sort((a, b) =>
        a.nombre.localeCompare(b.nombre)
      );

      setPeliculas(peliculasOrdenadas);
    } catch (error) {
      console.error("Error al obtener películas:", error);
    }
  };

  const eliminarPelicula = async (id) => {
    const confirmar = await Swal.fire({
      title: "¿Estás seguro?",
      text: "Esta acción no se puede deshacer.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
    });

    if (!confirmar.isConfirmed) return;

    const token = localStorage.getItem("token");

    try {
      await axios.delete(
        `http://localhost:8080/api/v1/peliculas/eliminar/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setPeliculas((prev) => prev.filter((p) => p.idPelicula !== id));

      Swal.fire("Eliminado", "La película fue eliminada correctamente", "success");
    } catch (error) {
      Swal.fire("Error", "No se pudo eliminar la película.", "error");
    }
  };

  const abrirModal = (pelicula) => {
    setPeliculaSeleccionada(pelicula);
    setPuntaje(5);
    setModalOpen(true);
  };

  const enviarCalificacion = async () => {
    const token = localStorage.getItem("token");
    try {
      await axios.post(
        `http://localhost:8080/api/v1/calificaciones/calificar/${peliculaSeleccionada.idPelicula}?puntaje=${puntaje}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      Swal.fire("✔ Calificación realizada", "Gracias por votar 😎", "success");
      setModalOpen(false);
    } catch (err) {
      Swal.fire("⚠ Error", "Ya calificaste esta película o hubo un problema.", "error");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white p-8">

      {/* Header */}
      <div className="flex justify-between items-center mb-6 max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold">🎬 Bienvenido al Catálogo de Películas</h1>

        <button
          onClick={() => {
            localStorage.removeItem("token");
            localStorage.removeItem("rol");
            navigate("/login");
          }}
          className="px-4 py-2 bg-yellow-800 hover:bg-red-600 text-white font-bold rounded-lg"
        >
          🔒 Cerrar Sesión
        </button>
      </div>

      {/* Admin */}
      {rol === "admin" && (
        <div className="flex gap-3 mb-6 max-w-3xl mx-auto">
          <button
            onClick={() => navigate("/registro")}
            className="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-black font-bold rounded-lg"
          >
            ➕ Crear Usuario
          </button>
          <button
            onClick={() => navigate("/crear-pelicula")}
            className="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-black font-bold rounded-lg"
          >
            🎥 Crear Película
          </button>
        </div>
      )}

      {/* Lista */}
      <div className="max-w-3xl mx-auto">
        <h2 className="text-xl font-semibold mb-4">Películas Disponibles</h2>

        {peliculas.length === 0 ? (
          <p className="text-gray-400 text-center">No hay películas registradas.</p>
        ) : (
          <div className="grid gap-4">
            {peliculas.map((peli) => (
              <div
                key={peli.idPelicula}
                className="bg-gray-800 p-4 rounded-xl shadow-lg flex flex-col md:flex-row gap-6"
              >

                {/* Imagen para celu */}
                {peli.urlImagen && (
                  <div className="w-full md:w-auto flex justify-center md:justify-start">
                    <img
                      src={peli.urlImagen}
                      alt={peli.nombre}
                      className="w-40 h-56 object-cover rounded-lg shadow-md"
                    />
                  </div>
                )}

                <div className="flex flex-col flex-1">

                  <div className="min-h-28">
                    <h3 className="text-xl font-bold line-clamp-2">{peli.nombre}</h3>
                    <p className="text-xl text-gray-300">{peli.categoria.nombreCategoria}</p>
                    <p className="text-base text-gray-400">📅 {peli.anioLanzamiento}</p>
                  </div>

                  <div className="mt-auto flex flex-col md:flex-row gap-2">
                    <button
                      onClick={() => abrirModal(peli)}
                      className="px-4 py-2 bg-yellow-600 hover:bg-yellow-500 rounded text-black font-semibold w-full md:w-auto"
                    >
                      ⭐ Calificar
                    </button>

                    {rol === "admin" && (
                      <>
                        <button
                          onClick={() => navigate(`/editar/${peli.idPelicula}`)}
                          className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded text-white font-semibold w-full md:w-auto"
                        >
                          ✏️ Editar
                        </button>
                        <button
                          onClick={() => eliminarPelicula(peli.idPelicula)}
                          className="px-4 py-2 bg-red-500 hover:bg-red-600 rounded text-white font-semibold w-full md:w-auto"
                        >
                          🗑️ Eliminar
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
          <div className="bg-gray-900 p-6 rounded-xl w-80 text-white shadow-lg">

            <h2 className="text-xl font-bold mb-4">
              Calificar: {peliculaSeleccionada.nombre}
            </h2>

            <select
              className="w-full p-2 mb-4 rounded text-black"
              value={puntaje}
              onChange={(e) => setPuntaje(Number(e.target.value))}
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>
                  {"⭐".repeat(n)} ({n})
                </option>
              ))}
            </select>

            <div className="flex justify-end gap-2">
              <button className="px-4 py-2 bg-gray-600 hover:bg-gray-500 rounded" onClick={() => setModalOpen(false)}>
                Cancelar
              </button>
              <button className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded font-bold" onClick={enviarCalificacion}>
                Enviar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomeView;
