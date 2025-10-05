import { useEffect, useState } from "react";
import api from "../api/axios";
import "./Types.css";

export default function Types() {
  const [types, setTypes] = useState([]);
  const [form, setForm] = useState({ name: "", description: "" });

  const loadTypes = async () => {
    const { data } = await api.get("/types");
    setTypes(data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post("/types", form);
    setForm({ name: "", description: "" });
    loadTypes();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Eliminar tipo?")) return;
    await api.delete(`/types/${id}`);
    loadTypes();
  };

  useEffect(() => {
    loadTypes();
  }, []);

  return (
    <div className="types-container">
      <h2>Tipos</h2>
      <form onSubmit={handleSubmit} className="types-form">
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
        <button type="submit" className="submit-button">Agregar</button>
      </form>

      <ul className="types-list">
        {types.map((t) => (
          <li key={t._id} className="types-item">
            <div>
              <strong>{t.name}</strong> - {t.description}
            </div>
            <button
              onClick={() => handleDelete(t._id)}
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
