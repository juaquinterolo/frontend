import { useEffect, useState } from "react";
import api from "../api/axios";
import './Media.css';

export default function Media() {
  const [media, setMedia] = useState([]);
  const [genres, setGenres] = useState([]);
  const [directors, setDirectors] = useState([]);
  const [productions, setProductions] = useState([]);
  const [types, setTypes] = useState([]);

  const [form, setForm] = useState({
    title: "",
    synopsis: "",
    url: "",
    year: "",
    genre: "",
    director: "",
    production: "",
    type: "",
  });

  const loadData = async () => {
    const [m, g, d, p, t] = await Promise.all([
      api.get("/media"),
      api.get("/genres"),
      api.get("/directors"),
      api.get("/productions"),
      api.get("/types"),
    ]);
    setMedia(m.data);
    setGenres(g.data);
    setDirectors(d.data);
    setProductions(p.data);
    setTypes(t.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post("/media", form);
    setForm({
      title: "",
      synopsis: "",
      url: "",
      year: "",
      genre: "",
      director: "",
      production: "",
      type: "",
    });
    loadData();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Eliminar media?")) return;
    await api.delete(`/media/${id}`);
    loadData();
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="media-container">
      <h2>Media (Películas / Series)</h2>
      <form onSubmit={handleSubmit} className="media-form">
        <input
          placeholder="Título"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="input-field"
        />
        <input
          placeholder="Sinopsis"
          value={form.synopsis}
          onChange={(e) => setForm({ ...form, synopsis: e.target.value })}
          className="input-field"
        />
        <input
          placeholder="URL"
          value={form.url}
          onChange={(e) => setForm({ ...form, url: e.target.value })}
          className="input-field"
        />
        <input
          placeholder="Año"
          value={form.year}
          onChange={(e) => setForm({ ...form, year: e.target.value })}
          className="input-field"
        />

        <select
          value={form.genre}
          onChange={(e) => setForm({ ...form, genre: e.target.value })}
          className="input-field"
        >
          <option value="">Seleccionar género</option>
          {genres.map((g) => (
            <option key={g._id} value={g._id}>
              {g.name}
            </option>
          ))}
        </select>

        <select
          value={form.director}
          onChange={(e) => setForm({ ...form, director: e.target.value })}
          className="input-field"
        >
          <option value="">Seleccionar director</option>
          {directors.map((d) => (
            <option key={d._id} value={d._id}>
              {d.name}
            </option>
          ))}
        </select>

        <select
          value={form.production}
          onChange={(e) => setForm({ ...form, production: e.target.value })}
          className="input-field"
        >
          <option value="">Seleccionar productora</option>
          {productions.map((p) => (
            <option key={p._id} value={p._id}>
              {p.name}
            </option>
          ))}
        </select>

        <select
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
          className="input-field"
        >
          <option value="">Seleccionar tipo</option>
          {types.map((t) => (
            <option key={t._id} value={t._id}>
              {t.name}
            </option>
          ))}
        </select>

        <button type="submit" className="submit-button">
          Agregar
        </button>
      </form>

      <ul className="media-list">
        {media.map((m) => (
          <li key={m._id} className="media-item">
            {m.title} ({m.year}) - {m.genre?.name} - {m.type?.name}
            <button
              onClick={() => handleDelete(m._id)}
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