import { Router } from 'express';
import { userService } from '../services/userService.js';
import { authService } from '../services/authService.js';
import { authenticateToken } from '../middleware/authenticateToken.js';
import { authorizeAdmin } from '../middleware/authorizeAdmin.js';
import { validate } from '../middleware/validateRequest.js';
import { registerSchema, loginSchema } from '../lib/validators/userValidators.js';

export const router = Router();

// Rota para registrar um novo usuário (Pública) - com validação e erro centralizado
router.post('/register', validate(registerSchema), async (req, res, next) => {
  try {
    const user = await userService.createUser(req.body);
    res.status(201).json(user);
  } catch (error) {
    next(error);
  }
});

// Rota para login de usuário (Pública) - com validação
router.post('/login', validate(loginSchema), async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const authResult = await authService.login(email, password);

    if (authResult) {
      res.json(authResult);
    } else {
      res.status(401).json({ error: 'Credenciais inválidas.' });
    }
  } catch (error) {
    next(error);
  }
});

// Rota para listar todos os usuários (Protegida - Admin)
router.get('/', authenticateToken, authorizeAdmin, async (req, res, next) => {
  try {
    const users = await userService.getAllUsers();
    res.json(users);
  } catch (error) {
    next(error);
  }
});

// Rota para buscar um usuário por ID (Protegida - Admin)
router.get('/:id', authenticateToken, async (req, res, next) => {
  try {
    // Verifica se o usuário logado está tentando acessar seu próprio perfil ou se é um admin
    if (req.user.userId === req.params.id || req.user.role === 'ADMIN') {
      const user = await userService.getUserById(req.params.id);
      if (user) {
        res.json(user);
      } else {
        res.status(404).json({ error: 'Usuário não encontrado.' });
      }
    } else {
      res.status(403).json({ error: 'Acesso negado.' });
    }
  } catch (error) {
    next(error);
  }
});

// Rota para atualizar um usuário por ID (Protegida - Admin)
router.put('/:id', authenticateToken, authorizeAdmin, async (req, res, next) => {
  try {
    const updatedUser = await userService.updateUser(req.params.id, req.body);
    res.json(updatedUser);
  } catch (error) {
    next(error);
  }
});