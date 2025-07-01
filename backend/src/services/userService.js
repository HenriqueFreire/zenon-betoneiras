// backend/src/services/userService.js

import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

/**
 * O UserService gerencia a lógica de negócios para os usuários.
 */
class UserService {
  /**
   * Cria um novo usuário com senha criptografada.
   * @param {object} data - Os dados do usuário (name, email, password).
   * @returns {Promise<object>} O usuário criado (sem a senha).
   */
  async createUser(data) {
    const { name, email, password } = data;

    // Criptografa a senha antes de salvar
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
    });

    // Remove a senha do objeto de retorno
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  /**
   * Busca um usuário pelo email.
   * @param {string} email - O email do usuário.
   * @returns {Promise<object|null>} O usuário encontrado ou null.
   */
  async getUserByEmail(email) {
    return prisma.user.findUnique({ where: { email } });
  }

  /**
   * Busca um usuário pelo ID.
   * @param {string} id - O ID do usuário.
   * @returns {Promise<object|null>} O usuário encontrado ou null.
   */
  async getUserById(id) {
    const user = await prisma.user.findUnique({ where: { id } });
    if (!user) return null;

    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
}

// Exporta uma instância única do serviço (Singleton)
export const userService = new UserService();
