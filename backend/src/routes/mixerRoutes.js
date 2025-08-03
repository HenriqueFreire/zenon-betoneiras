// backend/src/routes/mixerRoutes.js

import { Router } from 'express';
import { mixerService } from '../services/mixerService.js';
import { authenticateToken } from '../middleware/authenticateToken.js';
import { authorizeAdmin } from '../middleware/authorizeAdmin.js';

export const router = Router();

// Rota para criar uma nova betoneira (Protegida - Admin)
router.post('/', authenticateToken, authorizeAdmin, async (req, res) => {
  try {
    const mixer = await mixerService.createMixer(req.body);
    res.status(201).json(mixer);
  } catch (error) {
    res.status(400).json({ error: 'Não foi possível criar a betoneira.' });
  }
});

// Rota para listar todas as betoneiras (Pública)
router.get('/', async (req, res) => {
  try {
    const mixers = await mixerService.getAllMixers();
    res.json(mixers);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar as betoneiras.' });
  }
});

// Rota para buscar uma betoneira por serialCode (Pública)
router.get('/:serialCode', async (req, res) => {
  try {
    const mixer = await mixerService.getMixerById(req.params.serialCode);
    if (mixer) {
      res.json(mixer);
    } else {
      res.status(404).json({ error: 'Betoneira não encontrada.' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar a betoneira.' });
  }
});

// Rota para atualizar uma betoneira (Protegida - Admin)
router.put('/:serialCode', authenticateToken, authorizeAdmin, async (req, res) => {
  try {
    const updatedMixer = await mixerService.updateMixer(req.params.serialCode, req.body);
    res.json(updatedMixer);
  } catch (error) {
    res.status(400).json({ error: 'Não foi possível atualizar a betoneira.' });
  }
});

// Rota para deletar uma betoneira (Protegida - Admin)
router.delete('/:serialCode', authenticateToken, authorizeAdmin, async (req, res) => {
  try {
    await mixerService.deleteMixer(req.params.serialCode);
    res.status(204).send(); // Sem conteúdo
  } catch (error) {
    res.status(500).json({ error: 'Erro ao deletar a betoneira.' });
  }
});