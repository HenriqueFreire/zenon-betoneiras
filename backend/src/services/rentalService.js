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
   * @param {object} data - Os dados do aluguel (userId, mixerId, startDate).
   * @returns {Promise<object>} O aluguel criado.
   * @throws {Error} Se a betoneira não estiver disponível.
   */
  async createRental(data) {
    const { userId, mixerId, startDate } = data;

    // 1. Verificar se a betoneira está disponível
    const mixer = await prisma.mixer.findUnique({ where: { id: mixerId } });
    if (!mixer || !mixer.isAvailable) {
      throw new Error('A betoneira selecionada não está disponível para aluguel.');
    }

    // 2. Criar o aluguel no banco de dados
    const rental = await prisma.rental.create({
      data: {
        userId,
        mixerId,
        startDate: new Date(startDate),
      },
    });

    // 3. Marcar a betoneira como indisponível
    // Usamos o mixerService para garantir que a notificação do Observer seja enviada
    await mixerService.updateMixer(mixerId, { isAvailable: false });

    return rental;
  }

  /**
   * Retorna todos os aluguéis.
   * @returns {Promise<Array<object>>} Uma lista de todos os aluguéis.
   */
  async getAllRentals() {
    return prisma.rental.findMany({ include: { user: true, mixer: true } });
  }

  /**
   * Busca um aluguel pelo ID.
   * @param {string} id - O ID do aluguel.
   * @returns {Promise<object|null>} O aluguel encontrado ou null.
   */
  async getRentalById(id) {
    return prisma.rental.findUnique({ 
      where: { id },
      include: { user: true, mixer: true } 
    });
  }
}

// Exporta uma instância única do serviço (Singleton)
export const rentalService = new RentalService();
