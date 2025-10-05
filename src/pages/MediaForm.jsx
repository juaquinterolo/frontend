import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function MediaForm() {
  const [form, setForm] = useState({
    serial:'', title:'', synopsis:'', url:'', year:'', genre:'', director:'', production:'', type:''
  });
  const [imageFile, setImageFile] = useState(null);
  const [genres, setGenres] = useState([]);
  const [directors, setDirectors] = useState([]);
  const [productions, setProductions] = useState([]);
  const [types, setTypes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function loadLists() {
      const g = await api.get('/genres', { params: { state: 'Activo' } }); setGenres(g.data);
      const d = await api.get('/directors', { params: { state: 'Activo' } }); setDirectors(d.data);
      const p = await api.get('/productions', { params: { state: 'Activo' } }); setProductions(p.data);
      const t = await api.get('/types'); setTypes(t.data);
    }
    loadLists();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    Object.keys(form).forEach(k => fd.append(k, form[k]));
    if (imageFile) fd.append('image', imageFile);
    await api.post('/media', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
    navigate('/media');
  };

  return (
    <form onSubmit={submit}>
      <input required value={form.serial} onChange={e => setForm({...form, serial: e.target.value})} placeholder="Serial"/>
      <input required value={form.title} onChange={e => setForm({...form, title: e.target.value})} placeholder="Título"/>
      <textarea value={form.synopsis} onChange={e => setForm({...form, synopsis: e.target.value})} placeholder="Sinopsis"/>
      <input required value={form.url} onChange={e => setForm({...form, url: e.target.value})} placeholder="URL"/>
      <input type="number" value={form.year} onChange={e => setForm({...form, year: e.target.value})} placeholder="Año"/>
      <select required value={form.genre} onChange={e => setForm({...form, genre: e.target.value})}>
        <option value="">-- seleccionar género activo --</option>
        {genres.map(g => <option key={g._id} value={g._id}>{g.name}</option>)}
      </select>
      {/* Director / Production / Type similar */}
      <input type="file" accept="image/*" onChange={e => setImageFile(e.target.files[0])}/>
      <button>Guardar Media</button>
    </form>
  );
}
