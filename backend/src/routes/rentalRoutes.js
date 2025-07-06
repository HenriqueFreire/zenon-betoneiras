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
  } catch (error) {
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
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar o aluguel.' });
  }
});

// Rota para buscar aluguéis por ID de usuário
router.get('/user/:userId', async (req, res) => {
  try {
    const rentals = await rentalService.getRentalsByUserId(req.params.userId);
    res.json(rentals);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar aluguéis do usuário.' });
  }
});


