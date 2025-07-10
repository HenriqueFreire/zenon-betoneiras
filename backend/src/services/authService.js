
// backend/src/services/authService.js

import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || 'supersecretjwtkey'; // Use uma chave secreta forte em produção!

/**
 * O AuthService gerencia a lógica de autenticação de usuários.
 */
class AuthService {
  /**
   * Autentica um usuário e gera um token JWT.
   * @param {string} email - O email do usuário.
   * @param {string} password - A senha do usuário.
   * @returns {Promise<string|null>} O token JWT se a autenticação for bem-sucedida, ou null.
   */
  async login(email, password) {
    try {
      const user = await prisma.user.findUnique({ where: { email } });

      if (!user) {
        console.log('Login attempt: User not found for email:', email);
        return null; // Usuário não encontrado
      }

      const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

      if (!isPasswordValid) {
        console.log('Login attempt: Invalid password for user:', email);
        return null; // Senha inválida
      }

      // Gera um token JWT
      const token = jwt.sign({ userId: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '1h' });

      return { token, userId: user.id, role: user.role };
    } catch (error) {
      console.error('AuthService login error (detailed):', error.message, error.stack); // Log mais detalhado
      throw error; // Re-lança o erro para ser capturado pela rota
    }
  }
}

export const authService = new AuthService();
