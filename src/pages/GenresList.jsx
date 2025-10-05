import React, { useEffect, useState } from 'react';
import { getGenres, deleteGenre } from '../services/genreService';
import { Link } from 'react-router-dom';

export default function GenresList() {
  const [genres, setGenres] = useState([]);
  useEffect(() => { load(); }, []);
  const load = async () => {
    const data = await getGenres(); setGenres(data);
  };
  const handleDelete = async (id) => {
    if (!window.confirm('Eliminar género?')) return;
    await deleteGenre(id);
    load();
  };
  return (
    <div>
      <h2>Géneros</h2>
      <Link to="/genres/new"><button>Nuevo Género</button></Link>
      <table>
        <thead><tr><th>Nombre</th><th>Estado</th><th>Acciones</th></tr></thead>
        <tbody>
          {genres.map(g => (
            <tr key={g._id}>
              <td>{g.name}</td>
              <td>{g.state}</td>
              <td>
                <Link to={`/genres/${g._id}/edit`}><button>Editar</button></Link>
                <button onClick={() => handleDelete(g._id)}>Borrar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}