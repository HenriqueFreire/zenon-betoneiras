// backend/src/routes/rentalRoutes.js

import { Router } from 'express';
import { rentalService } from '../services/rentalService.js';
import { authenticateToken } from '../middleware/authenticateToken.js';
import { authorizeAdmin } from '../middleware/authorizeAdmin.js';

export const router = Router();

// Rota para criar um novo aluguel (Protegida - Usuário Logado)
router.post('/', authenticateToken, async (req, res) => {
  try {
    // Adiciona o ID do usuário logado ao corpo da requisição para garantir que o aluguel seja associado a ele.
    const rentalData = { ...req.body, userId: req.user.id };
    const rental = await rentalService.createRental(rentalData);
    res.status(201).json(rental);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Rota para listar todos os aluguéis (Protegida - Admin)
router.get('/', authenticateToken, authorizeAdmin, async (req, res) => {
  try {
    const rentals = await rentalService.getAllRentals();
    res.json(rentals);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar os aluguéis.' });
  }
});

// Rota para buscar um aluguel por ID (Protegida - Dono do Aluguel ou Admin)
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const rental = await rentalService.getRentalById(req.params.id);
    if (rental) {
      // Verifica se o usuário logado é o dono do aluguel ou um admin
      if (req.user.id === rental.userId || req.user.role === 'ADMIN') {
        res.json(rental);
      } else {
        res.status(403).json({ error: 'Acesso negado.' });
      }
    } else {
      res.status(404).json({ error: 'Aluguel não encontrado.' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar o aluguel.' });
  }
});

// Rota para buscar aluguéis por ID de usuário (Protegida - Dono ou Admin)
router.get('/user/:userId', authenticateToken, async (req, res) => {
  try {
    // Verifica se o usuário logado está tentando acessar seus próprios aluguéis ou se é um admin
    if (req.user.id === req.params.userId || req.user.role === 'ADMIN') {
      const rentals = await rentalService.getRentalsByUserId(req.params.userId);
      res.json(rentals);
    } else {
      res.status(403).json({ error: 'Acesso negado.' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar aluguéis do usuário.' });
  }
});

// Rota para buscar aluguéis por serialCode da betoneira (Pública ou Protegida - Admin)
// Vamos manter pública por enquanto, pois pode ser útil para o frontend mostrar um calendário.
router.get('/mixer/:serialCode/rentals', async (req, res) => {
  try {
    const rentals = await rentalService.getRentalsByMixerSerialCode(req.params.serialCode);
    res.json(rentals);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar aluguéis da betoneira.' });
  }
});

// Rota para buscar detalhes de disponibilidade da betoneira (Pública)
router.get('/mixer/:serialCode/availability', async (req, res) => {
  try {
    const availabilityDetails = await rentalService.getMixerAvailabilityDetails(req.params.serialCode);
    res.json(availabilityDetails);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Rota para atualizar um aluguel existente (Protegida - Admin)
router.put('/:id', authenticateToken, authorizeAdmin, async (req, res) => {
  try {
    const updatedRental = await rentalService.updateRental(req.params.id, req.body);
    res.json(updatedRental);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});