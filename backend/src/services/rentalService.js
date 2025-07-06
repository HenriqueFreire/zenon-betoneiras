// backend/src/services/rentalService.js

import { PrismaClient } from '@prisma/client';
import { mixerService } from './mixerService.js'; // Usaremos para verificar e atualizar a betoneira

const prisma = new PrismaClient();

/**
 * O RentalService gerencia a lógica de negócios para os aluguéis.
 */
class RentalService {
  /**
   * Cria um novo aluguel.
   * @param {object} data - Os dados do aluguel.
   * @returns {Promise<object>} O aluguel criado.
   * @throws {Error} Se a betoneira não estiver disponível.
   */
  async createRental(data) {
    const { userId, concreteMixerSerialCode, deliveryAddress, startDate, endDate, totalPriceBrl, status } = data;

    // 1. Verificar se a betoneira está disponível
    const concreteMixer = await prisma.concreteMixer.findUnique({ where: { serialCode: concreteMixerSerialCode } });
    if (!concreteMixer || concreteMixer.status !== 'available') {
      throw new Error('A betoneira selecionada não está disponível para aluguel.');
    }

    // 2. Criar o aluguel no banco de dados
    const rental = await prisma.rental.create({
      data: {
        userId,
        concreteMixerId: concreteMixerSerialCode,
        deliveryAddress,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        totalPriceBrl,
        status: status || 'pending',
      },
    });

    // 3. Marcar a betoneira como indisponível
    await mixerService.updateMixer(concreteMixerSerialCode, { status: 'rented' });

    return rental;
  }

  /**
   * Retorna todos os aluguéis.
   * @returns {Promise<Array<object>>} Uma lista de todos os aluguéis.
   */
  async getAllRentals() {
    return prisma.rental.findMany({ include: { user: true, concreteMixer: true } });
  }

  /**
   * Busca um aluguel pelo ID.
   * @param {string} id - O ID do aluguel.
   * @returns {Promise<object|null>} O aluguel encontrado ou null.
   */
  async getRentalById(id) {
    return prisma.rental.findUnique({ 
      where: { id },
      include: { user: true, concreteMixer: true } 
    });
  }

  /**
   * Busca aluguéis por ID de usuário.
   * @param {string} userId - O ID do usuário.
   * @returns {Promise<Array<object>>} Uma lista de aluguéis do usuário.
   */
  async getRentalsByUserId(userId) {
    return prisma.rental.findMany({
      where: { userId },
      include: { user: true, concreteMixer: true },
    });
  }
}

// Exporta uma instância única do serviço (Singleton)
export const rentalService = new RentalService();
