import { Router } from 'express';
import { userService } from '../services/userService.js';
import { authService } from '../services/authService.js';
import { authenticateToken } from '../middleware/authenticateToken.js';
import { authorizeAdmin } from '../middleware/authorizeAdmin.js';
import { errorHandler } from './middleware/errorHandler.js';
import { validate } from '../middleware/validateRequest.js';
import { registerSchema } from '../lib/validators/userValidators.js';

export const router = Router();

// Rota para registrar um novo usuário (Pública) - Agora com validação
router.post('/register', validate(registerSchema), async (req, res, next) => {
  try {
    // O corpo da requisição já foi validado pelo middleware
    const user = await userService.createUser(req.body);
    res.status(201).json(user);
  } catch (error) {
    // O erro de e-mail duplicado (P2002) ainda precisa ser tratado aqui
    if (error.code === 'P2002' && error.meta?.target?.includes('email')) {
      return res.status(409).json({ error: 'Este email já está em uso.' });
    }
    // Outros erros serão passados para o futuro middleware de erro centralizado
    next(error);
  }
});

// Rota para login de usuário (Pública)
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const authResult = await authService.login(email, password);

    if (authResult) {
      res.json(authResult);
    } else {
      res.status(401).json({ error: 'Credenciais inválidas.' });
    }
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Ocorreu um erro interno no servidor.' });
  }
});

// Rota para listar todos os usuários (Protegida - Admin)
router.get('/', authenticateToken, authorizeAdmin, async (req, res) => {
  try {
    const users = await userService.getAllUsers();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar os usuários.' });
  }
});

// Rota para buscar um usuário por ID (Protegida - Admin)
router.get('/:id', authenticateToken, authorizeAdmin, async (req, res) => {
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

// Rota para atualizar um usuário por ID (Protegida - Admin)
router.put('/:id', authenticateToken, authorizeAdmin, async (req, res) => {
  try {
    const updatedUser = await userService.updateUser(req.params.id, req.body);
    res.json(updatedUser);
  } catch (error) {
    res.status(400).json({ error: 'Não foi possível atualizar o usuário.' });
  }
});

app.use(errorHandler);