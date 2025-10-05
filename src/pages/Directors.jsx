import { useEffect, useState } from "react";
import api from "../api/axios";
import "./Directors.css";

export default function Directors() {
  const [directors, setDirectors] = useState([]);
  const [form, setForm] = useState({ name: "" });

  const loadDirectors = async () => {
    const { data } = await api.get("/directors");
    setDirectors(data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post("/directors", form);
    setForm({ name: "" });
    loadDirectors();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Eliminar director?")) return;
    await api.delete(`/directors/${id}`);
    loadDirectors();
  };

  useEffect(() => {
    loadDirectors();
  }, []);

return (
    <div className="directors-container">
      <h2>Directores</h2>
      <form onSubmit={handleSubmit} className="directors-form">
        <input
          placeholder="Nombre"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="input-field"
        />
        <button type="submit" className="submit-button">Agregar</button>
      </form>

      <ul className="directors-list">
        {directors.map((d) => (
          <li key={d._id} className="directors-item">
            <div>
              <strong>{d.name}</strong> ({d.state})
            </div>
            <button
              onClick={() => handleDelete(d._id)}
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