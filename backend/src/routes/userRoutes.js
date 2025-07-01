// backend/src/routes/userRoutes.js

import { Router } from 'express';
import { userService } from '../services/userService.js';

const router = Router();

// Rota para criar um novo usuário
router.post('/', async (req, res) => {
  try {
    const user = await userService.createUser(req.body);
    res.status(201).json(user);
  } catch (error) {
    // Verifica se o erro é de violação de unicidade (ex: email já existe)
    if (error.code === 'P2002') {
      return res.status(409).json({ error: 'Um usuário com este email já existe.' });
    }
    res.status(400).json({ error: 'Não foi possível criar o usuário.' });
  }
});

// Rota para buscar um usuário por ID
router.get('/:id', async (req, res) => {
  try {
    const user = await userService.getUserById(req.params.id);
    if (user) {
      res.json(user);
    } else {
      res.status(404).json({ error: 'Usuário não encontrado.' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar o usuário.' });
  }
});

export default router;
