import React, { useEffect, useState } from 'react';
import { createGenre, updateGenre } from '../services/genreService';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function GenreForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', description: '', state: 'Activo' });

  useEffect(() => {
    if (id) load();
  }, [id]);

  const load = async () => {
    const res = await api.get(`/genres/${id}`);
    setForm(res.data);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (id) await updateGenre(id, form);
    else await createGenre(form);
    navigate('/genres');
  };

  return (
    <form onSubmit={submit}>
      <div>
        <label>Nombre</label>
        <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} required/>
      </div>
      <div>
        <label>Descripción</label>
        <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})}/>
      </div>
      <div>
        <label>Estado</label>
        <select value={form.state} onChange={e => setForm({...form, state: e.target.value})}>
          <option value="Activo">Activo</option>
          <option value="Inactivo">Inactivo</option>
        </select>
      </div>
      <button>Guardar</button>
    </form>
  );
}