
// frontend/src/api/api.js

import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001/api', // URL base do seu backend
});

export default api;
