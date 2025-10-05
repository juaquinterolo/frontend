import api from './api';

export const getGenres = (params) => api.get('/genres', { params }).then(r => r.data);
export const createGenre = (genre) => api.post('/genres', genre).then(r => r.data);
export const updateGenre = (id, data) => api.put(`/genres/${id}`, data).then(r => r.data);
export const deleteGenre = (id) => api.delete(`/genres/${id}`).then(r => r.data);
