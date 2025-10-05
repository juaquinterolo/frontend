import { useEffect, useState } from "react";
import api from "../api/axios";
import "./Productions.css";

export default function Productions() {
  const [productions, setProductions] = useState([]);
  const [form, setForm] = useState({ name: "", slogan: "", description: "" });

  const loadProductions = async () => {
    const { data } = await api.get("/productions");
    setProductions(data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post("/productions", form);
    setForm({ name: "", slogan: "", description: "" });
    loadProductions();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Eliminar productora?")) return;
    await api.delete(`/productions/${id}`);
    loadProductions();
  };

  useEffect(() => {
    loadProductions();
  }, []);

  return (
    <div className="productions-container">
      <h2>Productoras</h2>
      <form onSubmit={handleSubmit} className="productions-form">
        <input
          placeholder="Nombre"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="input-field"
        />
        <input
          placeholder="Slogan"
          value={form.slogan}
          onChange={(e) => setForm({ ...form, slogan: e.target.value })}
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

      <ul className="productions-list">
        {productions.map((p) => (
          <li key={p._id} className="productions-item">
            <div>
              <strong>{p.name}</strong> - {p.slogan}
            </div>
            <button
              onClick={() => handleDelete(p._id)}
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
