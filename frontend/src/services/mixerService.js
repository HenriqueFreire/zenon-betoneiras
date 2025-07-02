// frontend/src/services/mixerService.js

import api from '../api/api';

const mixerService = {
  getAllMixers: async () => {
    const response = await api.get('/mixers');
    return response.data;
  },

  getMixerById: async (id) => {
    const response = await api.get(`/mixers/${id}`);
    return response.data;
  },

  createMixer: async (mixerData) => {
    const response = await api.post('/mixers', mixerData);
    return response.data;
  },

  updateMixer: async (id, mixerData) => {
    const response = await api.put(`/mixers/${id}`, mixerData);
    return response.data;
  },

  deleteMixer: async (id) => {
    const response = await api.delete(`/mixers/${id}`);
    return response.data;
  },
};

export default mixerService;