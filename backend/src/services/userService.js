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
   * @param {object} data - Os dados do usuário (name, email, password, role).
   * @returns {Promise<object>} O usuário criado (sem a senha).
   */
  async createUser(data) {
    const { name, email, password, role } = data;

    // Criptografa a senha antes de salvar
    const passwordHash = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
        role: role || 'client', // Default role
      },
    });

    // Remove a senha do objeto de retorno
    const { passwordHash: _, ...userWithoutPassword } = user;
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

    const { passwordHash, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  /**
   * Retorna todos os usuários (sem a senha).
   * @returns {Promise<Array<object>>} Uma lista de todos os usuários.
   */
  async getAllUsers() {
    const users = await prisma.user.findMany();
    return users.map(user => {
      const { passwordHash, ...userWithoutPassword } = user;
      return userWithoutPassword;
    });
  }

  /**
   * Atualiza os dados de um usuário.
   * @param {string} id - O ID do usuário.
   * @param {object} data - Os dados a serem atualizados (name, email, password).
   * @returns {Promise<object>} O usuário atualizado (sem a senha).
   */
  async updateUser(id, data) {
    const { name, email, currentPassword, newPassword } = data;
    let updateData = {};

    if (name !== undefined) updateData.name = name;
    if (email !== undefined) updateData.email = email;

    if (newPassword) {
      if (!currentPassword) {
        throw new Error('A senha atual é necessária para alterar a senha.');
      }

      const user = await prisma.user.findUnique({ where: { id } });
      if (!user) {
        throw new Error('Usuário não encontrado.');
      }

      const isPasswordValid = await bcrypt.compare(currentPassword, user.passwordHash);
      if (!isPasswordValid) {
        throw new Error('Senha atual incorreta.');
      }

      updateData.passwordHash = await bcrypt.hash(newPassword, 10);
    }

    const updatedUser = await prisma.user.update({
      where: { id },
      data: updateData,
    });

    const { passwordHash: _, ...userWithoutPassword } = updatedUser;
    return userWithoutPassword;
  }
}

// Exporta uma instância única do serviço (Singleton)
export const userService = new UserService();
