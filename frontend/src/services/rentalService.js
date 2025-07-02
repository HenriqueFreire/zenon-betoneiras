// frontend/src/services/rentalService.js

import api from '../api/api';

const rentalService = {
  createRental: async (rentalData) => {
    const response = await api.post('/rentals', rentalData);
    return response.data;
  },

  getAllRentals: async () => {
    const response = await api.get('/rentals');
    return response.data;
  },

  getRentalById: async (id) => {
    const response = await api.get(`/rentals/${id}`);
    return response.data;
  },
};

export default rentalService;