import { useEffect, useState } from "react";
import api from "../api/axios";
import "./Genres.css";

export default function Genres() {
  const [genres, setGenres] = useState([]);
  const [form, setForm] = useState({ name: "", description: "" });

  const loadGenres = async () => {
    const { data } = await api.get("/genres");
    setGenres(data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/genres", form);
      setForm({ name: "", description: "" });
      loadGenres();
    } catch (err) {
      alert("Error: " + err.response?.data?.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Eliminar género?")) return;
    await api.delete(`/genres/${id}`);
    loadGenres();
  };

  useEffect(() => {
    loadGenres();
  }, []);

  return (
    <div className="genres-container">
      <h2>Géneros</h2>
      <form onSubmit={handleSubmit} className="genres-form">
        <input
          placeholder="Nombre"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="input-field"
        />
        <input
          placeholder="Descripción"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="input-field"
        />
        <button type="submit" className="submit-button">Crear</button>
      </form>

      <ul className="genres-list">
        {genres.map((g) => (
          <li key={g._id} className="genres-item">
            <div>
              <strong>{g.name}</strong> ({g.state})
            </div>
            <button
              onClick={() => handleDelete(g._id)}
              className="delete-button"
            >
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
