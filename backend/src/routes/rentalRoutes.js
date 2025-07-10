// backend/src/routes/rentalRoutes.js

import { Router } from 'express';
import { rentalService } from '../services/rentalService.js';

export const router = Router();

// Rota para criar um novo aluguel
router.post('/', async (req, res) => {
  try {
    const rental = await rentalService.createRental(req.body);
    res.status(201).json(rental);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Rota para listar todos os aluguéis
router.get('/', async (req, res) => {
  try {
    const rentals = await rentalService.getAllRentals();
    res.json(rentals);
  } // eslint-disable-next-line no-unused-vars
  catch (error) {
    res.status(500).json({ error: 'Erro ao buscar os aluguéis.' });
  }
});

// Rota para buscar um aluguel por ID
router.get('/:id', async (req, res) => {
  try {
    const rental = await rentalService.getRentalById(req.params.id);
    if (rental) {
      res.json(rental);
    } else {
      res.status(404).json({ error: 'Aluguel não encontrado.' });
    }
  } // eslint-disable-next-line no-unused-vars
  catch (error) {
    res.status(500).json({ error: 'Erro ao buscar o aluguel.' });
  }
});

// Rota para buscar aluguéis por ID de usuário
router.get('/user/:userId', async (req, res) => {
  try {
    const rentals = await rentalService.getRentalsByUserId(req.params.userId);
    res.json(rentals);
  } // eslint-disable-next-line no-unused-vars
  catch (error) {
    res.status(500).json({ error: 'Erro ao buscar aluguéis do usuário.' });
  }
});

// Rota para buscar aluguéis por serialCode da betoneira
router.get('/mixer/:serialCode/rentals', async (req, res) => {
  try {
    const rentals = await rentalService.getRentalsByMixerSerialCode(req.params.serialCode);
    res.json(rentals);
  } // eslint-disable-next-line no-unused-vars
  catch (error) {
    res.status(500).json({ error: 'Erro ao buscar aluguéis da betoneira.' });
  }
});

// Rota para buscar detalhes de disponibilidade da betoneira
router.get('/mixer/:serialCode/availability', async (req, res) => {
  try {
    const availabilityDetails = await rentalService.getMixerAvailabilityDetails(req.params.serialCode);
    res.json(availabilityDetails);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Rota para atualizar um aluguel existente
router.put('/:id', async (req, res) => {
  try {
    const updatedRental = await rentalService.updateRental(req.params.id, req.body);
    res.json(updatedRental);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});